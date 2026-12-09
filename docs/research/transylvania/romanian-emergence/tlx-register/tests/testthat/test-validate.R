source(file.path("..", "..", "R", "validate.R"))

# The T-LX register checks (plan tlx-lexical-test.md; codebook.md). The valid fixture has one
# excluded root, three classed roots (contact, common, undecided) and one included but unclassed.
fx <- function(f) test_path("fixtures", "valid", f)
fixture <- function() read_register(fx(""))
threshold <- function() read_threshold(fx("hypotheses.md"))
lemmas <- function() read_wp5_lemmas(fx("wp5-lemma.csv"))
check <- function(reg = fixture(), th = threshold(), stage = "classing") validate_register(reg, th, lemmas(), stage)
rules_of <- function(...) unique(check(...)$rule)

test_that("the valid fixture passes", {
  expect_equal(nrow(check()), 0)
})

test_that("the threshold line is read from the hypotheses file", {
  th <- threshold()
  expect_equal(nrow(th), 1)
  expect_equal(th$value, 0.40)
  expect_equal(th$fixed_on, "2026-12-15")
  expect_equal(th$fixed_by, "A. Coder")
})

test_that("ids are LX and three digits, and unique", {
  reg <- fixture(); reg$item$item_id[2] <- "LX2"
  expect_true("ID-PATTERN" %in% rules_of(reg))
  reg <- fixture(); reg$item$item_id[2] <- "LX001"
  expect_true("ID-DUPLICATE" %in% rules_of(reg))
})

test_that("every row names its root", {
  reg <- fixture(); reg$item$root[5] <- NA
  expect_true("ROOT-MISSING" %in% rules_of(reg))
})

test_that("values outside the codebook fail", {
  for (field in c("included", "exclusion_reason", "semantic_field", "contact_class", "orel_view", "locator_status", "brancus")) {
    reg <- fixture(); reg$item[[field]][1] <- "nonsense"
    expect_true("ENUM-INVALID" %in% rules_of(reg), info = field)
  }
})

test_that("an excluded root gives its reason, and only an excluded root has one", {
  reg <- fixture(); reg$item$exclusion_reason[4] <- NA
  expect_true("EXCLUSION-REASON" %in% rules_of(reg))
  reg <- fixture(); reg$item$exclusion_reason[5] <- "latin"
  expect_true("EXCLUSION-REASON" %in% rules_of(reg))
})

test_that("only an included root is classed", {
  reg <- fixture(); reg$item$included[2] <- NA
  expect_true("CLASS-NOT-INCLUDED" %in% rules_of(reg))
  reg <- fixture(); reg$item$contact_class[4] <- "common"
  expect_true("CLASS-NOT-INCLUDED" %in% rules_of(reg))
})

test_that("contact names the sound change or morphology that decides it", {
  reg <- fixture(); reg$item$basis[1] <- NA
  expect_true("BASIS-MISSING" %in% rules_of(reg))
})

test_that("a classed root carries its field, Orel's view, Brancus, coder and date", {
  for (field in c("semantic_field", "orel_view", "brancus", "classed_by", "classed_on")) {
    reg <- fixture(); reg$item[[field]][2] <- NA
    expect_true("CLASS-FIELDS" %in% rules_of(reg), info = field)
  }
})

test_that("dates are YYYY-MM-DD", {
  reg <- fixture(); reg$item$classed_on[2] <- "20 Dec 2026"
  expect_true("DATE-INVALID" %in% rules_of(reg))
})

test_that("nothing is classed before the threshold is written", {
  expect_true("THRESHOLD-MISSING" %in% rules_of(th = read_threshold(fx("item.csv"))))
  reg <- fixture(); reg$item$classed_on[3] <- "2026-12-14"
  expect_true("CLASSED-BEFORE-THRESHOLD" %in% rules_of(reg))
})

test_that("an unclassed register needs no threshold yet", {
  reg <- fixture(); reg$item$contact_class <- NA; reg$reclass <- reg$reclass[0, ]
  expect_equal(nrow(check(reg, th = read_threshold(fx("item.csv")))), 0)
})

test_that("the threshold is one line, a share between 0 and 1", {
  two <- rbind(threshold(), threshold())
  expect_true("THRESHOLD-DUPLICATE" %in% rules_of(th = two))
  th <- threshold(); th$value <- 1.4
  expect_true("THRESHOLD-RANGE" %in% rules_of(th = th))
})

test_that("a verified locator names who read it, when and in which copy", {
  for (field in c("orel_locator", "verified_by", "verified_on", "consulted_copy")) {
    reg <- fixture(); reg$item[[field]][1] <- NA
    expect_true("LOCATOR-VERIFIED" %in% rules_of(reg), info = field)
  }
})

test_that("Brancus listed or other needs a page", {
  reg <- fixture(); reg$item$brancus_page[2] <- NA
  expect_true("BRANCUS-PAGE" %in% rules_of(reg))
})

test_that("a WP5 lemma exists and keeps WP5's semantic field", {
  reg <- fixture(); reg$item$lemma_id[2] <- "L999"
  expect_true("LEMMA-UNKNOWN" %in% rules_of(reg))
  reg <- fixture(); reg$item$semantic_field[1] <- "flora"
  expect_true("LEMMA-FIELD" %in% rules_of(reg))
})

test_that("a re-classed root was classed, and is re-classed 14 days later at the earliest", {
  reg <- fixture(); reg$reclass$item_id[1] <- "LX005"
  expect_true("RECLASS-UNKNOWN" %in% rules_of(reg))
  reg <- fixture(); reg$reclass$reclassed_on[1] <- "2027-01-02"
  expect_true("RECLASS-EARLY" %in% rules_of(reg))
  reg <- fixture(); reg$reclass$reclassed_by[1] <- NA
  expect_true("RECLASS-FIELDS" %in% rules_of(reg))
  reg <- fixture(); reg$reclass$contact_class[1] <- "maybe"
  expect_true("ENUM-INVALID" %in% rules_of(reg))
})

test_that("the analysis stage needs every inclusion decided and every included root classed", {
  expect_true("INCLUSION-OPEN" %in% rules_of(stage = "analysis") || "CLASS-OPEN" %in% rules_of(stage = "analysis"))
  reg <- fixture(); reg$item <- reg$item[-5, ]
  expect_equal(nrow(check(reg, stage = "analysis")), 0)
  reg <- fixture(); reg$item$included[5] <- NA
  expect_true("INCLUSION-OPEN" %in% rules_of(reg, stage = "analysis"))
  expect_true("CLASS-OPEN" %in% rules_of(stage = "analysis"))
})

test_that("the count needs the threshold line and at least one included root", {
  none <- read_threshold(fx("item.csv"))
  reg <- fixture(); reg$item$contact_class <- NA; reg$item$included <- "no"; reg$item$exclusion_reason <- "latin"
  reg$reclass <- reg$reclass[0, ]
  expect_equal(nrow(check(reg, th = none)), 0)
  expect_true("THRESHOLD-MISSING" %in% rules_of(reg, th = none, stage = "analysis"))
  expect_true("INVENTORY-EMPTY" %in% rules_of(reg, stage = "analysis"))
})
