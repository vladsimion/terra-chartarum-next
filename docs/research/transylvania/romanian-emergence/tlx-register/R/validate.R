# T-LX lexical test register: integrity checks (plan ../tlx-lexical-test.md; codebook.md).
# validate_register() returns one row per problem (rule, table, row, message); zero rows means
# the register passes. Stage "classing" allows open decisions; "analysis" requires every
# inclusion decided, every included root classed, the re-class drawn and done, the threshold
# written and at least one root included.

INCLUDED         <- c("yes", "no")
EXCLUSION_REASON <- c("latin", "third_language", "not_connected")
CONTACT_CLASS    <- c("contact", "common", "undecided")
OREL_VIEW        <- c("alb_to_rom", "rom_to_alb", "common", "unstated")
SEMANTIC_FIELD   <- c("pastoral", "flora", "fauna", "body", "household", "landscape", "other")
LOCATOR_STATUS   <- c("pending", "verified")
BRANCUS          <- c("listed", "other", "not_treated")
RECLASS_FRACTION <- 0.2
RECLASS_MIN_DAYS <- 14
THRESHOLD_LINE   <- "^T-LX long-contact threshold: ([0-9.]+) \\(fixed (\\d{4}-\\d{2}-\\d{2}) by (.+)\\)\\s*$"

read_csv_chr <- function(path) {
  utils::read.csv(path, colClasses = "character", na.strings = "", encoding = "UTF-8", check.names = FALSE)
}

read_register <- function(dir) {
  list(item = read_csv_chr(file.path(dir, "item.csv")), reclass = read_csv_chr(file.path(dir, "reclass.csv")))
}

# Every threshold line in the file, with its line number. Zero rows if the author has not written it.
read_threshold <- function(path) {
  lines <- if (file.exists(path)) readLines(path, encoding = "UTF-8", warn = FALSE) else character()
  hit <- which(grepl(THRESHOLD_LINE, lines, perl = TRUE))
  m <- regmatches(lines[hit], regexec(THRESHOLD_LINE, lines[hit], perl = TRUE))
  data.frame(line = hit,
             value = as.numeric(vapply(m, `[`, "", 2)),
             fixed_on = vapply(m, `[`, "", 3),
             fixed_by = trimws(vapply(m, `[`, "", 4)),
             stringsAsFactors = FALSE)
}

read_wp5_lemmas <- function(path) if (file.exists(path)) read_csv_chr(path) else NULL

blank <- function(x) is.na(x) | trimws(as.character(x)) == ""
is_date <- function(x) {
  ok <- !blank(x) & grepl("^\\d{4}-\\d{2}-\\d{2}$", x)
  ok[ok] <- !is.na(as.Date(x[ok], "%Y-%m-%d", optional = TRUE))
  ok
}
as_day <- function(x) { d <- rep(as.Date(NA), length(x)); ok <- is_date(x); d[ok] <- as.Date(x[ok]); d }

# Rows a re-class must cover: classed included roots.
classed_rows <- function(item) item$included %in% "yes" & item$contact_class %in% CONTACT_CLASS
reclass_target <- function(n) if (n == 0) 0 else max(1, ceiling(RECLASS_FRACTION * n))

validate_register <- function(reg, threshold, wp5_lemmas = NULL, stage = c("classing", "analysis")) {
  stage <- match.arg(stage)
  out <- list()
  add <- function(rule, table, rows, msg) {
    if (length(rows)) out[[length(out) + 1]] <<- data.frame(rule = rule, table = table, row = rows,
                                                            message = msg, stringsAsFactors = FALSE)
  }
  it <- reg$item; rc <- reg$reclass

  # Identity
  add("ID-PATTERN", "item", which(blank(it$item_id) | !grepl("^LX\\d{3}$", it$item_id)), "item_id must be LX and three digits")
  add("ID-DUPLICATE", "item", which(duplicated(it$item_id)), "duplicate item_id")
  add("ROOT-MISSING", "item", which(blank(it$root)), "every row names its Romanian root")

  # Vocabularies
  enums <- list(included = INCLUDED, exclusion_reason = EXCLUSION_REASON, semantic_field = SEMANTIC_FIELD,
                contact_class = CONTACT_CLASS, orel_view = OREL_VIEW, brancus = BRANCUS)
  for (f in names(enums)) {
    add("ENUM-INVALID", "item", which(!blank(it[[f]]) & !(it[[f]] %in% enums[[f]])), paste("unknown", f))
  }
  add("ENUM-INVALID", "item", which(!(it$locator_status %in% LOCATOR_STATUS)), "locator_status must be pending or verified")
  add("ENUM-INVALID", "reclass", which(!blank(rc$contact_class) & !(rc$contact_class %in% CONTACT_CLASS)), "unknown contact_class")

  # Inclusion and classing
  excluded <- it$included %in% "no"
  classed <- !blank(it$contact_class)
  add("EXCLUSION-REASON", "item", which(excluded & blank(it$exclusion_reason)), "an excluded root gives its exclusion_reason")
  add("EXCLUSION-REASON", "item", which(!excluded & !blank(it$exclusion_reason)), "only an excluded root has an exclusion_reason")
  add("CLASS-NOT-INCLUDED", "item", which(classed & !(it$included %in% "yes")), "only an included root is classed")
  add("BASIS-MISSING", "item", which(it$contact_class %in% "contact" & blank(it$basis)),
      "contact names the sound change or morphology that decides it, in basis")
  missing_fields <- Reduce(`|`, lapply(c("semantic_field", "orel_view", "brancus", "classed_by", "classed_on"),
                                       function(f) blank(it[[f]])))
  add("CLASS-FIELDS", "item", which(classed & missing_fields),
      "a classed root needs semantic_field, orel_view, brancus, classed_by and classed_on")
  for (f in c("classed_on", "verified_on")) {
    add("DATE-INVALID", "item", which(!blank(it[[f]]) & !is_date(it[[f]])), paste(f, "must be YYYY-MM-DD"))
  }

  # The threshold, written before anything is classed (plan §5)
  th <- threshold
  if (nrow(th) > 1) add("THRESHOLD-DUPLICATE", "hypotheses", th$line[-1], "the T-LX threshold is written once")
  add("THRESHOLD-RANGE", "hypotheses", th$line[is.na(th$value) | th$value <= 0 | th$value >= 1],
      "the threshold is a share strictly between 0 and 1")
  add("DATE-INVALID", "hypotheses", th$line[!is_date(th$fixed_on)], "the threshold's date must be YYYY-MM-DD")
  if (nrow(th) == 0) {
    add("THRESHOLD-MISSING", "item", which(classed), "no T-LX threshold line in hypotheses.md: nothing may be classed yet")
  } else {
    fixed <- as_day(th$fixed_on[1])
    add("CLASSED-BEFORE-THRESHOLD", "item", which(classed & !is.na(fixed) & as_day(it$classed_on) < fixed),
        paste("classed before the threshold was fixed on", th$fixed_on[1]))
  }

  # Sources
  verified <- it$locator_status %in% "verified"
  add("LOCATOR-VERIFIED", "item",
      which(verified & (blank(it$orel_locator) | blank(it$verified_by) | !is_date(it$verified_on) | blank(it$consulted_copy))),
      "verified needs orel_locator, verified_by, verified_on (YYYY-MM-DD) and consulted_copy")
  add("BRANCUS-PAGE", "item", which(it$brancus %in% c("listed", "other") & blank(it$brancus_page)),
      "Brancus listed or other needs brancus_page")

  # The join to WP5's forty words
  if (!is.null(wp5_lemmas)) {
    has <- !blank(it$lemma_id)
    add("LEMMA-UNKNOWN", "item", which(has & !(it$lemma_id %in% wp5_lemmas$lemma_id)), "lemma_id is not in WP5's lemma.csv")
    wp5_field <- wp5_lemmas$semantic_field[match(it$lemma_id, wp5_lemmas$lemma_id)]
    add("LEMMA-FIELD", "item", which(has & !blank(it$semantic_field) & !blank(wp5_field) & it$semantic_field != wp5_field),
        "semantic_field differs from WP5's for the same lemma")
  }

  # The blind re-class
  is_classed <- classed_rows(it)
  add("RECLASS-UNKNOWN", "reclass", which(!(rc$item_id %in% it$item_id[is_classed])), "item_id is not a classed included root")
  add("ID-DUPLICATE", "reclass", which(duplicated(rc$item_id)), "a root is drawn once")
  add("RECLASS-FIELDS", "reclass", which(!is_date(rc$drawn_on) | blank(rc$seed)), "a drawn row needs drawn_on (YYYY-MM-DD) and seed")
  done <- !blank(rc$contact_class)
  add("RECLASS-FIELDS", "reclass", which(done & (blank(rc$reclassed_by) | !is_date(rc$reclassed_on))),
      "a re-classed row needs reclassed_by and reclassed_on (YYYY-MM-DD)")
  first <- as_day(it$classed_on[match(rc$item_id, it$item_id)])
  add("RECLASS-EARLY", "reclass", which(done & !is.na(first) & as_day(rc$reclassed_on) < first + RECLASS_MIN_DAYS),
      paste("re-classed fewer than", RECLASS_MIN_DAYS, "days after classed_on"))

  if (stage == "analysis") {
    add("INCLUSION-OPEN", "item", which(blank(it$included)), "inclusion not decided yet")
    add("CLASS-OPEN", "item", which(it$included %in% "yes" & blank(it$contact_class)), "included root not classed yet")
    if (nrow(th) == 0) add("THRESHOLD-MISSING", "hypotheses", 0L, "no T-LX threshold line in hypotheses.md: nothing to count against")
    if (!any(it$included %in% "yes")) add("INVENTORY-EMPTY", "item", 0L, "no included root to count")
    need <- reclass_target(sum(is_classed))
    if (nrow(rc) < need) add("RECLASS-SHORT", "reclass", 0L, paste("the re-class needs", need, "roots; drawn:", nrow(rc)))
    add("RECLASS-OPEN", "reclass", which(!done), "drawn root not re-classed yet")
  }

  if (!length(out)) return(data.frame(rule = character(), table = character(), row = integer(), message = character()))
  do.call(rbind, out)
}

# Default paths, from the data folder: the threshold in the programme's hypotheses.md, WP5's lemmas beside us.
default_paths <- function(dir) {
  root <- dirname(normalizePath(dir))
  list(hypotheses = file.path(root, "..", "..", "hypotheses.md"),
       wp5_lemma = file.path(root, "..", "wp5-register", "data", "lemma.csv"))
}

if (sys.nframe() == 0) {
  args <- commandArgs(trailingOnly = TRUE)
  dir <- if (length(args)) args[1] else "data"
  stage <- if (length(args) > 1) args[2] else "classing"
  p <- default_paths(dir)
  problems <- validate_register(read_register(dir), read_threshold(p$hypotheses), read_wp5_lemmas(p$wp5_lemma), stage)
  if (nrow(problems)) { print(problems, row.names = FALSE); quit(status = 1) } else cat("OK: no problems\n")
}
