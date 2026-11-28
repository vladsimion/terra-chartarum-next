# WP5 substrate consensus register: integrity checks.
# validate_dataset() returns one row per problem (rule, table, row, message);
# zero rows means the dataset passes. Rules follow wp5-substrate-consensus-register.md §5-6.

ORIGIN_CODES   <- c("SUB-DAC", "SUB-PRE", "LAT", "SLV", "ALB", "GRK", "HUN", "OTH", "UNK")
NOT_TREATED    <- "NT"   # the source does not discuss the word: analysed as missing, never as "not substrate"
LOCATOR_STATUS <- c("pending", "verified")
ALB_COGNATE    <- c("yes", "no", "disputed")
SEMANTIC_FIELD <- c("pastoral", "flora", "fauna", "body", "household", "landscape", "other")
TABLES <- c("lemma", "rater", "verdict", "genealogy", "coder_check")

read_dataset <- function(dir) {
  ds <- lapply(TABLES, function(t) {
    utils::read.csv(file.path(dir, paste0(t, ".csv")), colClasses = "character",
                    na.strings = "", encoding = "UTF-8", check.names = FALSE)
  })
  names(ds) <- TABLES
  ds$verdict$hedge <- suppressWarnings(as.numeric(ds$verdict$hedge))
  ds
}

blank <- function(x) is.na(x) | trimws(as.character(x)) == ""

validate_dataset <- function(ds, stage = c("coding", "analysis")) {
  stage <- match.arg(stage)
  out <- list()
  add <- function(rule, table, rows, msg) {
    if (length(rows)) out[[length(out) + 1]] <<- data.frame(rule = rule, table = table, row = rows,
                                                            message = msg, stringsAsFactors = FALSE)
  }
  v <- ds$verdict; l <- ds$lemma; r <- ds$rater; g <- ds$genealogy; cc <- ds$coder_check

  # IDs
  for (t in list(list("lemma", l$lemma_id, "^L\\d{3}$"), list("rater", r$rater_id, "^R-[A-Z0-9]+$"),
                 list("verdict", v$verdict_id, "^V-L\\d{3}-R-[A-Z0-9]+$"))) {
    ids <- t[[2]]
    add("ID-DUPLICATE", t[[1]], which(duplicated(ids)), "duplicate id")
    add("ID-PATTERN", t[[1]], which(blank(ids) | !grepl(t[[3]], ids)), "id does not match its pattern")
  }
  add("ID-PATTERN", "verdict", which(!blank(v$verdict_id) & v$verdict_id != paste0("V-", v$lemma_id, "-", v$rater_id)),
      "verdict_id must be V-<lemma_id>-<rater_id>")

  # References
  add("REF-UNKNOWN", "verdict", which(!(v$lemma_id %in% l$lemma_id)), "unknown lemma_id")
  add("REF-UNKNOWN", "verdict", which(!(v$rater_id %in% r$rater_id)), "unknown rater_id")
  add("REF-UNKNOWN", "genealogy", which(!(g$rater_id %in% r$rater_id) | !(g$cites_rater_id %in% r$rater_id)), "unknown rater")
  add("REF-UNKNOWN", "genealogy", which(!blank(g$lemma_id) & !(g$lemma_id %in% l$lemma_id)), "unknown lemma_id")
  add("REF-UNKNOWN", "coder_check", which(!(cc$verdict_id %in% v$verdict_id)), "unknown verdict_id")

  # Vocabularies
  ok_primary <- c(ORIGIN_CODES, NOT_TREATED)
  add("ENUM-INVALID", "verdict", which(!blank(v$primary) & !(v$primary %in% ok_primary)), "unknown primary code")
  alt_bad <- vapply(v$alternatives, function(a) {
    if (blank(a)) return(FALSE)
    any(!(trimws(strsplit(a, ";")[[1]]) %in% ORIGIN_CODES))
  }, logical(1))
  add("ENUM-INVALID", "verdict", which(alt_bad), "unknown alternative code")
  add("ENUM-INVALID", "verdict", which(!(v$locator_status %in% LOCATOR_STATUS)), "locator_status must be pending or verified")
  add("ENUM-INVALID", "lemma", which(!blank(l$alb_cognate) & !(l$alb_cognate %in% ALB_COGNATE)), "unknown alb_cognate value")
  add("ENUM-INVALID", "lemma", which(!blank(l$semantic_field) & !(l$semantic_field %in% SEMANTIC_FIELD)), "unknown semantic_field")
  for (col in c("second_primary", "adjudicated_primary")) {
    add("ENUM-INVALID", "coder_check", which(!blank(cc[[col]]) & !(cc[[col]] %in% ok_primary)), paste("unknown", col))
  }

  # Coding rules
  coded <- !blank(v$primary) & v$primary %in% ORIGIN_CODES
  nt    <- !blank(v$primary) & v$primary == NOT_TREATED
  add("HEDGE-MISSING", "verdict", which(coded & is.na(v$hedge)), "a coded verdict needs a hedge (0-3)")
  add("HEDGE-RANGE", "verdict", which(!is.na(v$hedge) & !(v$hedge %in% 0:3)), "hedge must be 0, 1, 2 or 3")
  add("NT-CONTENT", "verdict", which(nt & (!is.na(v$hedge) | !blank(v$alternatives) | !blank(v$locator))),
      "a not-treated verdict carries no hedge, alternatives or locator")
  add("LOCATOR-MISSING", "verdict", which(coded & blank(v$locator)), "a coded verdict needs a locator")
  add("CODER-MISSING", "verdict", which((coded | nt) & blank(v$coder)), "a coded verdict needs a coder")
  ver <- v$locator_status %in% "verified"
  bad_date <- blank(v$verified_on) | !grepl("^\\d{4}-\\d{2}-\\d{2}$", v$verified_on)
  add("VERIFIED-INCOMPLETE", "verdict",
      which(ver & (blank(v$verified_by) | bad_date | blank(v$consulted_copy) | blank(v$locator))),
      "verified needs verified_by, verified_on (YYYY-MM-DD), consulted_copy and a locator")
  if (stage == "analysis") add("UNCODED", "verdict", which(blank(v$primary)), "verdict not yet coded")

  if (!length(out)) return(data.frame(rule = character(), table = character(), row = integer(), message = character()))
  do.call(rbind, out)
}

if (sys.nframe() == 0) {
  args <- commandArgs(trailingOnly = TRUE)
  dir <- if (length(args)) args[1] else "data"
  stage <- if (length(args) > 1) args[2] else "coding"
  p <- validate_dataset(read_dataset(dir), stage)
  if (nrow(p)) { print(p, row.names = FALSE); quit(status = 1) } else cat("OK: no problems\n")
}
