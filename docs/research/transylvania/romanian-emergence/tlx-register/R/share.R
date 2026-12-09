# T-LX lexical test: the share (plan ../tlx-lexical-test.md §4).
# Headline contact / (contact + common) over the classed included roots; bounds with every
# undecided counted as common (lower) and as contact (upper); the reading against the threshold
# fixed in hypotheses.md. Needs validate.R (CONTACT_CLASS, OREL_VIEW, read_register, ...).

tlx_share <- function(items, threshold) {
  cls <- items$contact_class[items$included %in% "yes" & items$contact_class %in% CONTACT_CLASS]
  k <- sum(cls == "contact"); c <- sum(cls == "common"); u <- sum(cls == "undecided")
  n <- k + c + u
  share <- if (k + c > 0) k / (k + c) else NA_real_
  lower <- if (n > 0) k / n else NA_real_
  upper <- if (n > 0) (k + u) / n else NA_real_
  reading <- if (n == 0) "no data" else if (is.na(threshold)) NA_character_ else
    if (lower > threshold) "above" else if (upper < threshold) "below" else "undecided"
  data.frame(n_contact = k, n_common = c, n_undecided = u, share = share, lower = lower, upper = upper,
             reading = reading, stringsAsFactors = FALSE)
}

# The headline, the pastoral share (no threshold of its own) and the share over the roots
# Brancus lists (the second check); the roots he gives another origin; Orel's view beside the class.
tlx_report <- function(reg, threshold) {
  it <- reg$item
  inc <- it[it$included %in% "yes", , drop = FALSE]
  shares <- rbind(
    cbind(subset = "all", tlx_share(inc, threshold)),
    cbind(subset = "pastoral", tlx_share(inc[inc$semantic_field %in% "pastoral", , drop = FALSE], NA_real_)),
    cbind(subset = "brancus_listed", tlx_share(inc[inc$brancus %in% "listed", , drop = FALSE], threshold))
  )
  shares$subset <- as.character(shares$subset)
  dis <- inc[inc$brancus %in% "other", c("item_id", "root", "contact_class", "orel_view", "brancus_page"), drop = FALSE]
  rownames(dis) <- NULL
  cl <- inc[inc$contact_class %in% CONTACT_CLASS, , drop = FALSE]
  tab <- table(factor(cl$orel_view, levels = OREL_VIEW), factor(cl$contact_class, levels = CONTACT_CLASS))
  list(threshold = threshold, shares = shares, disagreements = dis,
       orel_vs_class = matrix(tab, nrow = length(OREL_VIEW), dimnames = list(OREL_VIEW, CONTACT_CLASS)))
}

if (sys.nframe() == 0) {
  here <- function() {
    a <- grep("^--file=", commandArgs(FALSE), value = TRUE)
    dirname(normalizePath(sub("^--file=", "", a[1])))
  }
  source(file.path(here(), "validate.R"))
  args <- commandArgs(trailingOnly = TRUE)
  dir <- if (length(args)) args[1] else "data"
  p <- default_paths(dir)
  reg <- read_register(dir)
  th <- read_threshold(p$hypotheses)
  problems <- validate_register(reg, th, read_wp5_lemmas(p$wp5_lemma), "analysis")
  if (nrow(problems)) {
    cat("The register is not ready for the count:\n"); print(problems, row.names = FALSE); quit(status = 1)
  }
  r <- tlx_report(reg, th$value[1])
  cat(sprintf("T-LX long-contact threshold: %.2f (fixed %s by %s)\n\n", th$value[1], th$fixed_on[1], th$fixed_by[1]))
  print(r$shares, row.names = FALSE, digits = 3)
  cat("\nRoots Brancus gives another origin (left unresolved):\n")
  if (nrow(r$disagreements)) print(r$disagreements, row.names = FALSE) else cat("none\n")
  cat("\nOrel's view (rows) beside the class (columns):\n")
  print(r$orel_vs_class)
}
