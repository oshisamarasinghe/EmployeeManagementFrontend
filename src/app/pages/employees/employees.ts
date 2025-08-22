import {Component, OnInit} from '@angular/core';
import {EmployeeModule} from './employee.module';
import {EmployeeService} from '../../services/employee.service';
import {MatSnackBar, MatSnackBarModule} from '@angular/material/snack-bar';
import {MatCardContent, MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {AddEmployee} from '../../components/add-employee/add-employee';
import {MatDialog, MatDialogModule} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-employees',
  imports: [MatSnackBarModule, MatCardModule, MatCardContent, MatIconModule, MatTableModule, MatDialogModule,
    MatButtonModule, CommonModule],
  standalone: true,
  templateUrl: './employees.html',
  styleUrl: './employees.scss'
})
export class Employees implements OnInit {

  employees: EmployeeModule[] = [];
  displayedColumns: string[] = ['id', 'name', 'department', 'actions'];
  dataSource = new MatTableDataSource<EmployeeModule>();

  constructor(private employeeService: EmployeeService,
              private snackBar: MatSnackBar,
              private dialog: MatDialog) {
  }

  ngOnInit() {
    this.loadAllEmployees();
  }

  loadAllEmployees() {
    this.employeeService.getAllEmployees().subscribe(
      {
        next: (data) => {
          this.employees = data;
          this.dataSource.data = this.employees;
        },
        error: (err) => {
          this.showMessage('Error loading employees' + err.message)
        }
      }
    )
  }

  deleteEmployee(employee: EmployeeModule): void {
    if (confirm(`Are you sure you want to delete ${employee.name}?`)) {
      this.employeeService.deleteEmployeeById(employee.id!).subscribe({
        next: () => {
          this.employees = this.employees.filter(e => e.id !== employee.id);
          this.dataSource.data = this.employees;
          this.showMessage(`Employee ${employee.name} deleted successfully`);
          // this.loadAllEmployees();

        },
        error: (error) => {
          this.showMessage('Error deleting employee: ' + error.message);
        }
      });
    }
  }

  // editEmployee(employee: EmployeeModule){
  //   const dialogRef = this.dialog.open(AddEmployee, {
  //     width: '500px',
  //     data: employee
  //   });
  //   // dialogRef.afterClosed().subscribe((result: EmployeeModule) => {
  //   //   if (result !== null) {
  //   //     // Defer to next change detection cycle to avoid ExpressionChangedAfterItHasBeenCheckedError
  //   //     setTimeout(() => {
  //   //       this.loadAllEmployees();
  //   //     }, 0);
  //   //   }
  //   // });
  //
  //   dialogRef.afterClosed().subscribe(( employee: EmployeeModule| undefined) => {
  //     if (employee) {
  //       if (employee) {
  //         // Edit
  //         this.employeeService.updateEmployee(id, employee).subscribe({
  //           next: () => this.loadAllEmployees()
  //         });
  //       } else {
  //         // Add
  //         this.employeeService.addNewEmployee(employee).subscribe({
  //           next: () => this.loadAllEmployees()
  //         });
  //       }
  //     }
  //   });
  //
  // }

  // openAddDialog(): void {
  //   const dialogRef = this.dialog.open(AddEmployee, {
  //     width: '500px',
  //     data: null
  //   });
  //
  //   dialogRef.afterClosed().subscribe((result: EmployeeModule) => {
  //     if (result !== null) {
  //       setTimeout(() => {
  //         this.loadAllEmployees();
  //       }, 0);
  //     }
  //   });
  // }

  openDialog(employee?: EmployeeModule, id?: number) {
    const dialogRef = this.dialog.open(AddEmployee, {
      width: '500px',
      data: employee || null
    });

    dialogRef.afterClosed().subscribe((result: EmployeeModule | undefined) => {
      if (result) {
        if (employee !== null && employee !== undefined && id) {
          // Edit
          this.employeeService.updateEmployee(id, result).subscribe({
            next: () => {
              this.loadAllEmployees()
              this.snackBar.open("Successfully updated employee " + `${employee.name}`)
            },
            error: (err) => {
              this.snackBar.open("Error updating the employee" + `${employee.name}`)
            }
          },);
        } else {
          // Add
          this.employeeService.addNewEmployee(result).subscribe({
            next: () => {
              this.loadAllEmployees()
              this.snackBar.open(`Successfully added ${result.name} employee `)
            }, error: (err) => {
              this.snackBar.open("Error adding  the new employee")
            }
          });
        }
      }
    });
  }


  private showMessage(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom'
    });
  }
}
