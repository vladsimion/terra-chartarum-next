source(file.path("..", "..", "R", "validate.R"))
source(file.path("..", "..", "R", "share.R"))

# The share (plan §4). The fixture classes three included roots: LX001 contact (pastoral, Brancus
# listed), LX002 common (flora, Brancus other), LX003 undecided (pastoral, not treated by Brancus).
fx <- function(f) test_path("fixtures", "valid", f)
reg <- function() read_register(fx(""))
classed <- function(...) { it <- reg()$item; it$contact_class[c(...)] }

test_that("the headline counts contact against contact plus common, undecided apart", {
  s <- tlx_share(reg()$item, 0.40)
  expect_equal(c(s$n_contact, s$n_common, s$n_undecided), c(1, 1, 1))
  expect_equal(s$share, 1 / 2)
})

test_that("the bounds count every undecided as common, then as contact", {
  s <- tlx_share(reg()$item, 0.40)
  expect_equal(s$lower, 1 / 3)
  expect_equal(s$upper, 2 / 3)
})

test_that("the reading is undecided while the threshold lies within the bounds", {
  expect_equal(tlx_share(reg()$item, 0.40)$reading, "undecided")
  expect_equal(tlx_share(reg()$item, 0.30)$reading, "above")
  expect_equal(tlx_share(reg()$item, 0.70)$reading, "below")
})

test_that("a bound equal to the threshold does not decide the reading", {
  expect_equal(tlx_share(reg()$item, 1 / 3)$reading, "undecided")
  expect_equal(tlx_share(reg()$item, 2 / 3)$reading, "undecided")
})

test_that("excluded and unclassed roots are not counted", {
  it <- reg()$item; it$contact_class[4] <- "contact"; it$included[4] <- "no"
  expect_equal(tlx_share(it, 0.40)$n_contact, 1)
})

test_that("with nothing classed there is no share and no reading", {
  it <- reg()$item; it$contact_class <- NA
  s <- tlx_share(it, 0.40)
  expect_true(is.na(s$share)); expect_true(is.na(s$lower))
  expect_equal(s$reading, "no data")
})

test_that("with only undecided roots the bounds run from 0 to 1 and the headline is empty", {
  it <- reg()$item; it$contact_class[1:3] <- "undecided"
  s <- tlx_share(it, 0.40)
  expect_true(is.na(s$share))
  expect_equal(c(s$lower, s$upper), c(0, 1))
  expect_equal(s$reading, "undecided")
})

test_that("the report gives the pastoral share without a reading and the Brancus-listed share with one", {
  r <- tlx_report(reg(), 0.40)
  expect_equal(r$shares$subset, c("all", "pastoral", "brancus_listed"))
  past <- r$shares[r$shares$subset == "pastoral", ]
  expect_equal(c(past$n_contact, past$n_common, past$n_undecided), c(1, 0, 1))
  expect_true(is.na(past$reading))
  listed <- r$shares[r$shares$subset == "brancus_listed", ]
  expect_equal(c(listed$n_contact, listed$share, listed$reading), c("1", "1", "above"))
})

test_that("roots Brancus gives another origin are listed, unresolved", {
  r <- tlx_report(reg(), 0.40)
  expect_equal(r$disagreements$item_id, "LX002")
  expect_equal(r$disagreements$brancus_page, "21")
})

test_that("Orel's view is set beside the class", {
  r <- tlx_report(reg(), 0.40)
  expect_equal(r$orel_vs_class["alb_to_rom", "contact"], 1)
  expect_equal(r$orel_vs_class["common", "common"], 1)
  expect_equal(r$orel_vs_class["unstated", "undecided"], 1)
  expect_equal(sum(r$orel_vs_class), 3)
})
