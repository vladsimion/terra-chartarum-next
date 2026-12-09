source(file.path("..", "..", "R", "validate.R"))
source(file.path("..", "..", "R", "agreement.R"))

kripp_2011 <- function() {
  t <- utils::read.csv(test_path("fixtures", "agreement", "krippendorff-2011.csv"), na.strings = "")
  as.matrix(t[, c("A", "B", "C", "D")])
}
# Two coders, ten items, binary. Agree on 8 (4 x 1, 4 x 0), disagree on 2.
# alpha: n = 20 values, 10 of each; o(0,1) + o(1,0) = 4; 1 - 19 * 4 / (2 * 10 * 10) = 0.62
# AC1:   pa = 0.8; pi = (0.5, 0.5); pe = 2 * 0.25 / 1 = 0.5; (0.8 - 0.5) / 0.5 = 0.6
two_coders <- cbind(a = c(1, 1, 1, 1, 0, 0, 0, 0, 1, 0),
                    b = c(1, 1, 1, 1, 0, 0, 0, 0, 0, 1))
fixture <- function() read_dataset(test_path("fixtures", "valid"))

test_that("nominal alpha reproduces Krippendorff's published example", {
  expect_equal(kripp_alpha_nominal(kripp_2011()), 0.743, tolerance = 5e-4)
})
test_that("nominal alpha matches the hand-worked two-coder case", {
  expect_equal(kripp_alpha_nominal(two_coders), 0.62)
})
test_that("alpha ignores units with fewer than two values", {
  m <- rbind(two_coders, c(1, NA), c(NA, NA))
  expect_equal(kripp_alpha_nominal(m), 0.62)
})
test_that("alpha is 1 for perfect agreement and NA when there is no variation", {
  expect_equal(kripp_alpha_nominal(cbind(c(1, 2, 3), c(1, 2, 3))), 1)
  expect_true(is.na(kripp_alpha_nominal(cbind(c(1, 1, 1), c(1, 1, 1)))))
})
test_that("alpha works on category codes as text", {
  m <- matrix(c("SUB-DAC", "LAT")[two_coders + 1], ncol = 2)
  expect_equal(kripp_alpha_nominal(m), 0.62)
})

test_that("AC1 reproduces the documented value on Krippendorff's data", {
  expect_equal(gwet_ac1(kripp_2011()), 0.7754, tolerance = 5e-5)
})
test_that("AC1 matches the hand-worked two-coder case", {
  expect_equal(gwet_ac1(two_coders), 0.6)
})
test_that("AC1 counts the whole scale when categories are given", {
  # Unused categories lower pe: pi = (.5, .5, 0, 0); pe = .5 / 3; AC1 = (.8 - 1/6) / (5/6) = 0.76
  expect_equal(gwet_ac1(two_coders, categories = 0:3), 0.76)
})
test_that("AC1 stays defined when every value is the same category", {
  expect_equal(gwet_ac1(cbind(c(1, 1, 1), c(1, 1, 1))), 1)
})
test_that("AC1 rejects a value outside the given categories", {
  expect_error(gwet_ac1(two_coders, categories = 1), "outside")
})

test_that("the rating matrix has one row per lemma and one column per rater", {
  m <- rating_matrix(fixture())
  expect_equal(dimnames(m), list(c("L001", "L002"), c("R-BRA", "R-UNG")))
  expect_equal(m["L001", ], c(`R-BRA` = "SUB-PRE", `R-UNG` = "UNK"))
})
test_that("not treated and uncoded verdicts are missing, never a category", {
  m <- rating_matrix(fixture())
  expect_true(all(is.na(m["L002", ])))
})
test_that("the binary collapse folds SUB-DAC and SUB-PRE into substrate", {
  m <- rating_matrix(fixture(), collapse = "binary")
  expect_equal(unname(m["L001", ]), c("SUB", "NOT"))
})
test_that("the rating matrix can be restricted to some lemmas", {
  expect_equal(rownames(rating_matrix(fixture(), lemmas = "L001")), "L001")
})

test_that("the bootstrap interval brackets the estimate and is reproducible", {
  m <- kripp_2011()
  a <- bootstrap_ci(m, kripp_alpha_nominal, reps = 500, seed = 7)
  b <- bootstrap_ci(m, kripp_alpha_nominal, reps = 500, seed = 7)
  expect_identical(a, b)
  expect_true(a[["lower"]] <= 0.743 && 0.743 <= a[["upper"]])
  expect_equal(a[["estimate"]], kripp_alpha_nominal(m))
})
test_that("the bootstrap reports how many resamples gave no value", {
  m <- cbind(c(1, 1, 2), c(1, 1, 2))
  ci <- bootstrap_ci(m, kripp_alpha_nominal, reps = 200, seed = 1)
  expect_true(ci[["undefined"]] > 0)
  expect_equal(ci[["reps"]], 200)
})

test_that("register agreement reports alpha and AC1 over the whole scale", {
  ds <- fixture()
  ds$verdict$primary[2] <- "SUB-PRE"            # both raters agree on L001
  r <- register_agreement(ds, reps = 50)
  expect_equal(r$units, 1)
  expect_equal(r$categories, length(ORIGIN_CODES))
  expect_equal(r$ac1[["estimate"]], 1)
})
test_that("register agreement resamples only lemmas at least one source treats", {
  ds <- fixture()
  ds$verdict$primary[2] <- "SUB-PRE"            # L002 is treated by neither source
  r <- register_agreement(ds, reps = 50)
  expect_equal(r$ac1[["undefined"]], 0)
})
test_that("register agreement on the binary collapse uses two categories", {
  r <- register_agreement(fixture(), collapse = "binary", reps = 50)
  expect_equal(r$categories, 2)
})

test_that("coder agreement pairs each checked verdict with its second coding", {
  ds <- fixture()
  r <- coder_agreement(ds)
  expect_equal(r$pairs, 1)
})
test_that("coder agreement counts not treated as a coding decision", {
  ds <- fixture()
  ds$coder_check <- rbind(ds$coder_check, ds$coder_check)
  ds$coder_check$verdict_id[2] <- "V-L002-R-BRA"
  ds$coder_check$second_primary <- c("SUB-PRE", "UNK")  # first coder: SUB-PRE, NT
  r <- coder_agreement(ds)
  expect_equal(r$pairs, 2)
  expect_lt(r$alpha, 1)
})
test_that("coder agreement says whether alpha meets the 0.80 target", {
  ds <- fixture()
  ds$verdict$primary[2] <- "UNK"; ds$verdict$primary[3] <- "NT"
  ds$coder_check <- data.frame(verdict_id = c("V-L001-R-BRA", "V-L001-R-UNG", "V-L002-R-BRA"),
                               second_coder = "Reviewer", second_primary = c("SUB-PRE", "UNK", "NT"),
                               second_hedge = NA, adjudicated_primary = NA, adjudicated_hedge = NA, notes = NA)
  r <- coder_agreement(ds)
  expect_equal(r$alpha, 1)
  expect_true(r$meets_target)
})
test_that("coder agreement skips rows not yet coded twice", {
  ds <- fixture()
  ds$coder_check$second_primary <- NA
  expect_equal(coder_agreement(ds)$pairs, 0)
  expect_true(is.na(coder_agreement(ds)$alpha))
})
