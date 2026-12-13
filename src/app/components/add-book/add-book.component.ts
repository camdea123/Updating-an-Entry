import { Component, NgZone, OnInit } from '@angular/core';
import {FormBuilder, FormGroup} from "@angular/forms";
import {Router} from "@angular/router";
import {CrudService} from "src/app/service/crud.service";
@Component({
  selector: 'app-add-book',
  templateUrl: './add-book.component.html',
  styleUrls: ['./add-book.component.css']
})
export class AddBookComponent implements OnInit {
  bookForm: FormGroup;
  
  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private ngzone: NgZone,
    private crudService: CrudService
  ) {
    this.bookForm = this.formBuilder.group({
      isbn: [''],
      title: [''],
      author: [''],
      description: [''],
      published_year: [''],
      publisher: ['']
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    this.crudService.AddBook(this.bookForm.value)
    .subscribe({
      error: (err) => console.log(err)
    })
    this.ngzone.run(() => this.router.navigateByUrl('/books-list'))
  }

}
