# T-LX lexical test: the blind re-class (plan ../tlx-lexical-test.md §6).
# draw: 20% of the classed included roots (at least one), drawn with a recorded seed and written to
# reclass.csv without their first classes. report: agreement between the first class and the
# re-class, by Krippendorff's alpha (nominal) and Gwet's AC1 from WP5's agreement.R. A low value is
# reported, not acted on. Needs validate.R (classed_rows, reclass_target, read_register, ...).

RECLASS_COLUMNS <- c("item_id", "drawn_on", "seed", "contact_class", "reclassed_by", "reclassed_on")

draw_reclass <- function(items, seed, date = format(Sys.Date())) {
  ids <- items$item_id[classed_rows(items)]
  n <- reclass_target(length(ids))
  if (n == 0) stop("no classed roots to draw from")
  set.seed(as.integer(seed))
  picked <- sort(ids[sample.int(length(ids), n)])
  data.frame(item_id = picked, drawn_on = date, seed = as.character(seed), contact_class = NA_character_,
             reclassed_by = NA_character_, reclassed_on = NA_character_, stringsAsFactors = FALSE)[RECLASS_COLUMNS]
}

write_reclass <- function(dir, seed, date = format(Sys.Date())) {
  reg <- read_register(dir)
  if (nrow(reg$reclass)) stop("reclass.csv already holds a draw: the re-class is drawn once")
  d <- draw_reclass(reg$item, seed, date)
  utils::write.csv(d, file.path(dir, "reclass.csv"), row.names = FALSE, na = "", quote = FALSE, fileEncoding = "UTF-8")
  invisible(d)
}

# WP5's agreement functions, kept in their own environment.
load_agreement <- function(path) {
  env <- new.env()
  sys.source(path, envir = env)
  env
}

reclass_report <- function(reg, agreement) {
  rc <- reg$reclass[reg$reclass$contact_class %in% CONTACT_CLASS, , drop = FALSE]
  first <- reg$item$contact_class[match(rc$item_id, reg$item$item_id)]
  m <- cbind(first = first, second = rc$contact_class)
  list(n = nrow(m), agree = sum(m[, "first"] == m[, "second"]),
       alpha = if (nrow(m)) agreement$kripp_alpha_nominal(m) else NA_real_,
       ac1 = if (nrow(m)) agreement$gwet_ac1(m, CONTACT_CLASS) else NA_real_,
       pairs = data.frame(item_id = rc$item_id, first = first, second = rc$contact_class, stringsAsFactors = FALSE))
}

if (sys.nframe() == 0) {
  a <- grep("^--file=", commandArgs(FALSE), value = TRUE)
  here <- dirname(normalizePath(sub("^--file=", "", a[1])))
  source(file.path(here, "validate.R"))
  args <- commandArgs(trailingOnly = TRUE)
  usage <- "usage: Rscript R/reclass.R draw <data> <seed> | report <data>"
  if (length(args) < 2) stop(usage)
  dir <- args[2]
  if (args[1] == "draw") {
    if (length(args) < 3) stop(usage)
    d <- write_reclass(dir, args[3])
    cat(sprintf("Drew %d root(s) with seed %s into %s. Re-class them without looking at item.csv,\n",
                nrow(d), args[3], file.path(dir, "reclass.csv")))
    cat("no earlier than 14 days after each root's classed_on.\n")
  } else if (args[1] == "report") {
    r <- reclass_report(read_register(dir), load_agreement(file.path(here, "..", "..", "wp5-register", "R", "agreement.R")))
    cat(sprintf("Re-classed roots: %d; same class: %d\nKrippendorff's alpha (nominal): %.3f\nGwet's AC1: %.3f\n",
                r$n, r$agree, r$alpha, r$ac1))
  } else stop(usage)
}
