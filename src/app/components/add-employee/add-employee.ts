import {Component, Inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {EmployeeService} from '../../services/employee.service';
import {EmployeeModule} from '../../pages/employees/employee.module';
import {MatSnackBar} from '@angular/material/snack-bar';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {MatIconModule} from '@angular/material/icon';
import {CommonModule} from '@angular/common';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [MatIconModule, ReactiveFormsModule, CommonModule, MatFormFieldModule, MatIconModule,
    MatInputModule, MatButtonModule],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.scss'
})
export class AddEmployee implements OnInit {

  employeeForum: FormGroup;
  isEdit: boolean = false;
  loading: boolean = false;


  get isFormValid(): boolean {
    return this.employeeForum.valid && !this.loading;
  }


  constructor(private fb: FormBuilder,
              private employeeService: EmployeeService,
              private dialogRef: MatDialogRef<AddEmployee>,
              private snackBar: MatSnackBar,
              @Inject(MAT_DIALOG_DATA) public data: EmployeeModule) {

    this.employeeForum = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      // email: ['', [Validators.required, Validators.email]],
      department: ['', [Validators.required]],
      age: [0, [Validators.required, Validators.min(1)]]
    });

  }

  ngOnInit() {
    if (this.data) {
      this.isEdit = true;
      this.employeeForum.patchValue(this.data);
    }

  }

  onSave(): void {
    if (this.employeeForum.valid) {
      this.loading = true;

      const employee: EmployeeModule = this.employeeForum.value;

      // const operation = this.isEdit
      //   ? this.employeeService.updateEmployee(this.data.id!, employee)
      //   : this.employeeService.addNewEmployee(employee);
      //
      // operation.subscribe({
      //   next: (result) => {
      //
      //
      //     const message = this.isEdit
      //       ? `Employee ${employee.name} updated successfully`
      //       : `Employee ${employee.name} added successfully`;
      //
      //     this.snackBar.open(message, 'Close', {
      //       duration: 3000,
      //       panelClass: ['success-snackbar']
      //     });

      // Return true to indicate success
      this.dialogRef.close(employee);
      this.loading = false;
      //   },
      //   error: (error) => {
      //     this.loading = false;
      //     this.snackBar.open('Error saving employee: ' + error.message, 'Close', {
      //       duration: 5000,
      //       panelClass: ['error-snackbar']
      //     });
      //   }
      // });
    }
  }

  onCancel(): void {
    this.dialogRef.close(null);
  }


}
