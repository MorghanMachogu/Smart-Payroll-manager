# Server (PHP API)

## Setup
1. Place this `server/` folder in your web root (e.g., XAMPP `htdocs/smart-payroll-manager/server`).
2. Update DB credentials in `config/db.php` if needed.
3. Import `../db.sql` into phpMyAdmin.
4. Start Apache & MySQL.

## API endpoints
- GET `/api/employees/get.php`
- POST `/api/employees/add.php`
- PUT `/api/employees/update.php?id=`
- DELETE `/api/employees/delete.php?id=`
- GET `/api/salary/calculate.php?id=`
