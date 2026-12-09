source(file.path("..", "..", "R", "validate.R"))
source(file.path("..", "..", "R", "reclass.R"))

# The blind re-class (plan §6): 20% of the classed roots, at least one, drawn with a recorded seed
# and written without the first classes; agreement by WP5's Krippendorff's alpha and Gwet's AC1.
fx <- function(f) test_path("fixtures", "valid", f)
reg <- function() read_register(fx(""))
ag <- function() load_agreement(file.path("..", "..", "..", "wp5-register", "R", "agreement.R"))

many <- function(n) {
  it <- reg()$item[rep(1, n), ]
  it$item_id <- sprintf("LX%03d", seq_len(n))
  it$contact_class <- rep(c("contact", "common", "undecided"), length.out = n)
  it
}

test_that("the draw takes 20% of the classed included roots, rounded up", {
  expect_equal(nrow(draw_reclass(many(10), seed = 1, date = "2027-01-01")), 2)
  expect_equal(nrow(draw_reclass(many(11), seed = 1, date = "2027-01-01")), 3)
})

test_that("the draw takes at least one root", {
  expect_equal(nrow(draw_reclass(reg()$item, seed = 1, date = "2027-01-01")), 1)
})

test_that("the draw takes only classed included roots", {
  d <- draw_reclass(reg()$item, seed = 3, date = "2027-01-01")
  expect_true(d$item_id %in% c("LX001", "LX002", "LX003"))
})

test_that("the same seed draws the same roots, and records itself", {
  a <- draw_reclass(many(30), seed = 42, date = "2027-01-01")
  b <- draw_reclass(many(30), seed = 42, date = "2027-01-01")
  expect_equal(a$item_id, b$item_id)
  expect_equal(unique(a$seed), "42")
  expect_equal(unique(a$drawn_on), "2027-01-01")
})

test_that("the drawn rows carry no class", {
  d <- draw_reclass(many(10), seed = 1, date = "2027-01-01")
  expect_equal(names(d), RECLASS_COLUMNS)
  expect_true(all(is.na(d$contact_class)))
})

test_that("a drawn re-class passes the validator before and fails analysis until done", {
  r <- reg(); r$reclass <- draw_reclass(r$item, seed = 5, date = "2026-12-22")
  th <- read_threshold(fx("hypotheses.md")); lem <- read_wp5_lemmas(fx("wp5-lemma.csv"))
  expect_equal(nrow(validate_register(r, th, lem)), 0)
  r$item <- r$item[-5, ]
  expect_true("RECLASS-OPEN" %in% validate_register(r, th, lem, "analysis")$rule)
})

test_that("analysis needs the whole re-class drawn", {
  r <- reg(); r$item <- many(10); r$item$lemma_id <- NA; r$item$basis <- "x"
  th <- read_threshold(fx("hypotheses.md"))
  expect_true("RECLASS-SHORT" %in% validate_register(r, th, NULL, "analysis")$rule)
})

test_that("the draw refuses to overwrite a re-class already drawn", {
  dir <- tempfile(); dir.create(dir)
  file.copy(c(fx("item.csv"), fx("reclass.csv")), dir)
  expect_error(write_reclass(dir, seed = 1, date = "2027-01-01"), "already")
})

test_that("the draw writes reclass.csv when it is empty", {
  dir <- tempfile(); dir.create(dir)
  file.copy(fx("item.csv"), dir)
  writeLines(paste(RECLASS_COLUMNS, collapse = ","), file.path(dir, "reclass.csv"))
  write_reclass(dir, seed = 1, date = "2027-01-01")
  r <- read_register(dir)
  expect_equal(nrow(r$reclass), 1)
  expect_true(is.na(r$reclass$contact_class))
})

test_that("agreement is reported on the re-classed roots", {
  r <- reg()
  r$reclass <- rbind(r$reclass,
                     data.frame(item_id = c("LX001", "LX003"), drawn_on = "2026-12-22", seed = "7",
                                contact_class = c("contact", "common"), reclassed_by = "A. Coder",
                                reclassed_on = "2027-01-05"))
  a <- reclass_report(r, ag())
  expect_equal(a$n, 3)
  expect_equal(a$agree, 2)
  expect_equal(a$alpha, 12 / 22)
  expect_equal(a$ac1, 13 / 25)
})

test_that("rows drawn but not re-classed are left out of the agreement", {
  r <- reg(); r$reclass <- rbind(r$reclass, r$reclass); r$reclass$item_id[2] <- "LX001"
  r$reclass$contact_class[2] <- NA
  expect_equal(reclass_report(r, ag())$n, 1)
})
