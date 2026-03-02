import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BlogService, BlogResponseDTO } from '../../../services/blog.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-search-blogs',
  templateUrl: './search-blogs.component.html',
  styleUrls: ['./search-blogs.component.css']
})
export class SearchBlogsComponent implements OnInit {
  searchForm!: FormGroup;
  blogs: BlogResponseDTO[] = [];
  loading = false;
  submitted = false;
  searchPerformed = false;

  constructor(
    private formBuilder: FormBuilder,
    private blogService: BlogService,
    private toastr: ToastrService
  ) { }

  ngOnInit() {
    this.initializeForm();
  }

  initializeForm() {
    this.searchForm = this.formBuilder.group({
      searchType: ['category', Validators.required],
      category: ['', Validators.required],
      fromDate: [''],
      toDate: ['']
    });

    this.searchForm.get('searchType')?.valueChanges.subscribe(type => {
      this.updateValidators(type);
    });
  }

  updateValidators(type: string) {
    const fromDateControl = this.searchForm.get('fromDate');
    const toDateControl = this.searchForm.get('toDate');

    if (type === 'dateRange') {
      fromDateControl?.setValidators([Validators.required]);
      toDateControl?.setValidators([Validators.required]);
    } else {
      fromDateControl?.clearValidators();
      toDateControl?.clearValidators();
    }

    fromDateControl?.updateValueAndValidity();
    toDateControl?.updateValueAndValidity();
  }

  get f() { return this.searchForm.controls; }

  onSearch() {
    this.submitted = true;
    this.searchPerformed = true;

    if (this.searchForm.invalid) {
      this.toastr.error('Please fill in all required fields');
      return;
    }

    this.loading = true;
    const searchType = this.searchForm.get('searchType')?.value;
    const category = this.searchForm.get('category')?.value;

    if (searchType === 'category') {
      this.blogService.getBlogsByCategory(category).subscribe({
        next: (response: any) => {
          this.blogs = response.data;
          this.loading = false;
          if (this.blogs.length === 0) {
            this.toastr.info('No blogs found for this category');
          }
        },
        error: (error: any) => {
          this.loading = false;
          let errorMessage = error.error?.message || 'Failed to search blogs';
          errorMessage = errorMessage.replace(/for the user:\s*[^\s]+/gi, '').trim();
          errorMessage = errorMessage.replace(/userId[^\s]*/gi, '').trim();
          this.toastr.error(errorMessage);
        }
      });
    } else {
      const fromDate = this.formatDate(this.searchForm.get('fromDate')?.value);
      const toDate = this.formatDate(this.searchForm.get('toDate')?.value);
      this.blogService.getBlogsByDateRange(category, fromDate, toDate).subscribe({
        next: (response: any) => {
          this.blogs = response.data;
          this.loading = false;
          if (this.blogs.length === 0) {
            this.toastr.info('No blogs found for the selected criteria');
          }
        },
        error: (error: any) => {
          this.loading = false;
          let errorMessage = error.error?.message || 'Failed to search blogs';
          errorMessage = errorMessage.replace(/for (?:the )?user:\s*[0-9a-f-]+/gi, '').trim();
          errorMessage = errorMessage.replace(/userId[^\s]*/gi, '').trim();
          this.toastr.error(errorMessage);
        }
      });
    }
  }

  formatDate(date: string): string {
    if (!date) return '';
    const d = new Date(date);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const year = d.getFullYear();
    return `${year}-${month}-${day}`;
  }
}
