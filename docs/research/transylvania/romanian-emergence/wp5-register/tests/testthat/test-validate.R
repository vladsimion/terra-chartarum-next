source(file.path("..", "..", "R", "validate.R"))
fixture <- function() read_dataset(test_path("fixtures", "valid"))
rules_of <- function(ds) unique(validate_dataset(ds)$rule)

test_that("the valid fixture passes", {
  expect_equal(nrow(validate_dataset(fixture())), 0)
})
test_that("duplicate verdict ids fail", {
  ds <- fixture(); ds$verdict <- rbind(ds$verdict, ds$verdict[1, ])
  expect_true("ID-DUPLICATE" %in% rules_of(ds))
})
test_that("a verdict id must match its lemma and rater", {
  ds <- fixture(); ds$verdict$verdict_id[1] <- "V-L002-R-BRA-x"
  expect_true("ID-PATTERN" %in% rules_of(ds))
})
test_that("unknown lemma or rater references fail", {
  ds <- fixture(); ds$verdict$rater_id[1] <- "R-NOPE"; ds$verdict$verdict_id[1] <- "V-L001-R-NOPE"
  expect_true("REF-UNKNOWN" %in% rules_of(ds))
})
test_that("an unknown origin category fails", {
  ds <- fixture(); ds$verdict$primary[1] <- "DACIAN"
  expect_true("ENUM-INVALID" %in% rules_of(ds))
})
test_that("an unknown alternative category fails", {
  ds <- fixture(); ds$verdict$alternatives[1] <- "LAT;XYZ"
  expect_true("ENUM-INVALID" %in% rules_of(ds))
})
test_that("a coded verdict needs a hedge from 0 to 3", {
  ds <- fixture(); ds$verdict$hedge[1] <- NA
  expect_true("HEDGE-MISSING" %in% rules_of(ds))
  ds <- fixture(); ds$verdict$hedge[1] <- 5
  expect_true("HEDGE-RANGE" %in% rules_of(ds))
})
test_that("not treated carries no hedge, alternatives or locator", {
  ds <- fixture(); ds$verdict$hedge[3] <- 2
  expect_true("NT-CONTENT" %in% rules_of(ds))
})
test_that("a coded verdict needs a locator and a coder", {
  ds <- fixture(); ds$verdict$locator[2] <- NA
  expect_true("LOCATOR-MISSING" %in% rules_of(ds))
  ds <- fixture(); ds$verdict$coder[2] <- NA
  expect_true("CODER-MISSING" %in% rules_of(ds))
})
test_that("a verified locator needs who, when and which copy", {
  ds <- fixture(); ds$verdict$consulted_copy[1] <- NA
  expect_true("VERIFIED-INCOMPLETE" %in% rules_of(ds))
  ds <- fixture(); ds$verdict$verified_on[1] <- "1 Dec"
  expect_true("VERIFIED-INCOMPLETE" %in% rules_of(ds))
})
test_that("locator status is pending or verified", {
  ds <- fixture(); ds$verdict$locator_status[1] <- "done"
  expect_true("ENUM-INVALID" %in% rules_of(ds))
})
test_that("genealogy and coder checks point at real records", {
  ds <- fixture(); ds$genealogy$cites_rater_id[1] <- "R-NOPE"
  expect_true("REF-UNKNOWN" %in% rules_of(ds))
  ds <- fixture(); ds$coder_check$verdict_id[1] <- "V-L009-R-BRA"
  expect_true("REF-UNKNOWN" %in% rules_of(ds))
})
test_that("lemma attributes use their vocabularies", {
  ds <- fixture(); ds$lemma$alb_cognate[1] <- "maybe"
  expect_true("ENUM-INVALID" %in% rules_of(ds))
  ds <- fixture(); ds$lemma$semantic_field[1] <- "kitchen"
  expect_true("ENUM-INVALID" %in% rules_of(ds))
})
test_that("an uncoded verdict is allowed before analysis but not at analysis", {
  ds <- fixture()
  expect_false("UNCODED" %in% rules_of(ds))
  expect_true("UNCODED" %in% unique(validate_dataset(ds, stage = "analysis")$rule))
})
