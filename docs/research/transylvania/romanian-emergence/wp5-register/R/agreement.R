# WP5 substrate consensus register: agreement statistics (analysis plan §7, step 1).
# Krippendorff's alpha (nominal) and Gwet's AC1 on a units x raters matrix, NA = missing;
# a bootstrap over units; and the two readings the pilot needs: agreement between sources
# (NT is missing) and agreement between coders (NT is a coding decision).
# Needs validate.R (ORIGIN_CODES, NOT_TREATED, read_dataset, validate_dataset, blank).

SUBSTRATE <- c("SUB-DAC", "SUB-PRE")
CODER_TARGET <- 0.80

# Units x categories count table; a unit's row counts the values it received.
category_counts <- function(m, categories) {
  v <- as.vector(m)
  bad <- unique(v[!is.na(v) & !(v %in% categories)])
  if (length(bad)) stop("values outside the categories: ", paste(bad, collapse = ", "))
  vapply(categories, function(k) rowSums(m == k, na.rm = TRUE), numeric(nrow(m)))  |>
    matrix(nrow = nrow(m), ncol = length(categories))
}

observed_categories <- function(m) sort(unique(as.vector(m[!is.na(m)])))

# Krippendorff (2011), nominal metric, missing values allowed.
# Units with fewer than two values are not pairable and drop out.
kripp_alpha_nominal <- function(m) {
  m <- as.matrix(m)
  cats <- observed_categories(m)
  if (!length(cats)) return(NA_real_)
  cnt <- category_counts(m, cats)
  mu <- rowSums(cnt)
  cnt <- cnt[mu >= 2, , drop = FALSE]; mu <- mu[mu >= 2]
  if (!length(mu)) return(NA_real_)
  n <- sum(mu)
  nc <- colSums(cnt)
  # Observed disagreement: pairs of different values within a unit, each unit weighted 1 / (m_u - 1).
  d_obs <- sum((mu^2 - rowSums(cnt^2)) / (mu - 1))
  # Expected disagreement: pairs of different values across all pairable values.
  d_exp <- n^2 - sum(nc^2)
  if (d_exp == 0) return(NA_real_)
  1 - (n - 1) * d_obs / d_exp
}

# Gwet (2014), AC1 for several raters with missing values. pa over units with two or more
# values; the category shares pi over every unit with at least one. q is the length of
# `categories`: pass the whole scale, since categories nobody used still count in pe.
gwet_ac1 <- function(m, categories = NULL) {
  m <- as.matrix(m)
  if (is.null(categories)) categories <- observed_categories(m)
  q <- length(categories)
  if (q < 2) {
    if (!any(!is.na(m))) return(NA_real_)
    categories <- c(categories, ".other"); q <- 2   # one category observed and none given: pe = 0
  }
  cnt <- category_counts(m, categories)
  ri <- rowSums(cnt)
  cnt <- cnt[ri >= 1, , drop = FALSE]; ri <- ri[ri >= 1]
  two <- ri >= 2
  if (!any(two)) return(NA_real_)
  pa <- mean(rowSums(cnt[two, , drop = FALSE] * (cnt[two, , drop = FALSE] - 1)) / (ri[two] * (ri[two] - 1)))
  pi <- colMeans(cnt / ri)
  pe <- sum(pi * (1 - pi)) / (q - 1)
  (pa - pe) / (1 - pe)
}

# Percentile bootstrap, resampling units (lemmas). Resamples where the statistic is
# undefined are dropped and counted, never treated as zero.
bootstrap_ci <- function(m, stat, reps = 2000, level = 0.95, seed = 1) {
  m <- as.matrix(m)
  est <- stat(m)
  set.seed(seed)
  b <- vapply(seq_len(reps), function(i) stat(m[sample.int(nrow(m), replace = TRUE), , drop = FALSE]), numeric(1))
  ok <- b[!is.na(b)]
  a <- (1 - level) / 2
  ci <- if (length(ok)) stats::quantile(ok, c(a, 1 - a), names = FALSE) else c(NA_real_, NA_real_)
  c(estimate = est, lower = ci[1], upper = ci[2], reps = reps, undefined = sum(is.na(b)))
}

# Lemma x rater matrix of primary verdicts. NT and uncoded verdicts are NA (missing, never
# "not substrate"). collapse = "binary" folds SUB-DAC and SUB-PRE into SUB, the rest into NOT.
rating_matrix <- function(ds, collapse = c("none", "binary"), lemmas = NULL) {
  collapse <- match.arg(collapse)
  v <- ds$verdict
  rows <- if (is.null(lemmas)) ds$lemma$lemma_id else lemmas
  cols <- unique(v$rater_id)
  m <- matrix(NA_character_, length(rows), length(cols), dimnames = list(rows, cols))
  code <- ifelse(blank(v$primary) | v$primary == NOT_TREATED, NA_character_, v$primary)
  if (collapse == "binary") code <- ifelse(is.na(code), NA_character_, ifelse(code %in% SUBSTRATE, "SUB", "NOT"))
  keep <- v$lemma_id %in% rows
  m[cbind(match(v$lemma_id[keep], rows), match(v$rater_id[keep], cols))] <- code[keep]
  m
}

# Agreement between sources (analysis plan §7, step 1). AC1 counts the whole scale:
# the nine origin codes, or SUB / NOT after the binary collapse.
register_agreement <- function(ds, collapse = c("none", "binary"), lemmas = NULL, reps = 2000, seed = 1) {
  collapse <- match.arg(collapse)
  m <- rating_matrix(ds, collapse, lemmas)
  m <- m[rowSums(!is.na(m)) >= 1, , drop = FALSE]   # a lemma no source treats says nothing about agreement
  cats <-if (collapse == "binary") c("SUB", "NOT") else ORIGIN_CODES
  list(collapse = collapse,
       units = sum(rowSums(!is.na(m)) >= 2),
       raters = ncol(m),
       categories = length(cats),
       alpha = bootstrap_ci(m, kripp_alpha_nominal, reps, seed = seed),
       ac1 = bootstrap_ci(m, function(x) gwet_ac1(x, cats), reps, seed = seed))
}

# Agreement between the first and second coder on the coder_check sample. Here NT is a
# category: whether a source treats the word at all is a coding decision coders can disagree on.
coder_agreement <- function(ds) {
  cc <- ds$coder_check
  first <- ds$verdict$primary[match(cc$verdict_id, ds$verdict$verdict_id)]
  both <- !blank(first) & !blank(cc$second_primary)
  m <- cbind(first[both], cc$second_primary[both])
  alpha <- if (nrow(m)) kripp_alpha_nominal(m) else NA_real_
  list(pairs = nrow(m), alpha = alpha, target = CODER_TARGET,
       meets_target = !is.na(alpha) && alpha >= CODER_TARGET)
}

if (sys.nframe() == 0) {
  here <- dirname(sub("^--file=", "", grep("^--file=", commandArgs(FALSE), value = TRUE)))
  source(file.path(here, "validate.R"))
  args <- commandArgs(trailingOnly = TRUE)
  ds <- read_dataset(if (length(args)) args[1] else "data")
  p <- validate_dataset(ds, "coding")
  if (nrow(p)) { print(p, row.names = FALSE); quit(status = 1) }
  fmt <- function(x) if (is.na(x[["estimate"]])) "undefined" else
    sprintf("%.3f [%.3f, %.3f] (%d of %d resamples undefined)", x[["estimate"]], x[["lower"]], x[["upper"]],
            as.integer(x[["undefined"]]), as.integer(x[["reps"]]))
  cc <- coder_agreement(ds)
  cat(sprintf("Between coders: %d pairs, alpha %s, target %.2f %s\n", cc$pairs,
              if (is.na(cc$alpha)) "undefined" else sprintf("%.3f", cc$alpha), cc$target,
              if (cc$meets_target) "met" else "not met"))
  if (any(blank(ds$verdict$primary))) {
    cat("Between sources: not reported until every verdict is coded (validate.R ... analysis).\n")
  } else for (collapse in c("none", "binary")) {
    r <- register_agreement(ds, collapse)
    cat(sprintf("Between sources (%s, %d units, %d raters, %d categories):\n  alpha %s\n  AC1   %s\n",
                collapse, r$units, r$raters, r$categories, fmt(r$alpha), fmt(r$ac1)))
  }
}
