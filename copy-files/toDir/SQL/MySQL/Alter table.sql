



#ALTER TABLE total_liabilities
#CHANGE COLUMN mod_data mod_values DOUBLE;

#SELECT str_to_date('1/31/2003', '%m/%d/%Y');

#UPDATE total_liabilities
#SET mod_values = IF(total_liabilities = '#N/A N/A',NULL,total_liabilities);

UPDATE total_liabilities
SET mod_dates = str_to_date(date, '%m/%d/%Y');

SELECT * FROM total_liabilities;