import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BlogService } from '../../../services/blog.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-blog',
  templateUrl: './add-blog.component.html',
  styleUrls: ['./add-blog.component.css']
})
export class AddBlogComponent implements OnInit {
  addBlogForm!: FormGroup;
  loading = false;
  submitted = false;
  wordCount = 0;

  constructor(
    private formBuilder: FormBuilder,
    private blogService: BlogService,
    private router: Router,
    private toastr: ToastrService
  ) { }

  ngOnInit() {
    this.initializeForm();
  }

  initializeForm() {
    this.addBlogForm = this.formBuilder.group({
      blogName: ['', [Validators.required, Validators.minLength(20)]],
      category: ['', [Validators.required, Validators.minLength(20)]],
      article: ['', [Validators.required, Validators.minLength(1000)]],
      authorName: ['', Validators.required]
    });
  }

  get f() { return this.addBlogForm.controls; }

  countWords() {
    const article = this.addBlogForm.get('article')?.value || '';
    this.wordCount = article.trim().split(/\s+/).filter((w: string) => w).length;
  }

  onSubmit() {
    this.submitted = true;

    if (this.addBlogForm.invalid) {
      this.toastr.error('Please fill all required fields correctly');
      return;
    }

    this.loading = true;
    this.blogService.addBlog(this.addBlogForm.value).subscribe({
      next: (response: any) => {
        this.toastr.success(response.message || 'Blog added');
        this.router.navigate(['/my-blogs']);
      },
      error: (error: any) => {
        this.loading = false;
        let errorMessage = error.error?.message || 'Failed to add blog';
        errorMessage = errorMessage.replace(/for (?:the )?user:\s*[0-9a-f-]+/gi, '').trim();
        errorMessage = errorMessage.replace(/userId[^\s]*/gi, '').trim();
        this.toastr.error(errorMessage);
      }
    });
  }
}
