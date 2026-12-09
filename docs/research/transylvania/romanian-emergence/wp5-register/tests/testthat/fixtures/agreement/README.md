# Agreement fixtures with known values

`krippendorff-2011.csv`: the reliability data of Krippendorff, "Computing Krippendorff's Alpha-Reliability" (2011, University of Pennsylvania ScholarlyCommons, departmental paper 43), section C: four observers, twelve units, values 1–5, blanks missing. Published nominal α = 0.743. Gwet's AC1 on the same data, with the five observed categories, is 0.7754 (pa 0.8182, pe 0.1903), the value the `irrCAC` package documents for its `cac.raw4raters` dataset, which is this table.

The two-coder binary case in `test-agreement.R` is worked by hand in the test.
