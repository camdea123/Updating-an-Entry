import { Component, OnInit} from '@angular/core';
import{ActivatedRoute, Router} from "@angular/router";
import{CrudService} from "../../service/crud.service";

@Component({
  selector: 'app-edit-book',
  templateUrl: './edit-book.component.html',
  styleUrls: ['./edit-book.component.css']
})
export class EditBookComponent implements OnInit {

  book: any = {};

  constructor(
    private crudService: CrudService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

      this.crudService.GetBooks().subscribe((res: any) => {
        this.book = res.find((item: any) => item._id ===id);
      });
  }

  onSubmit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.crudService.UpdateBook(id, this.book).subscribe(
      (res) => {
        console.log('Book updated successfully:', res);
        this.router.navigate(['/books-list']);
      },
      (error) => {
        console.error('Error updating book:', error);
      }
    )
  }
}

