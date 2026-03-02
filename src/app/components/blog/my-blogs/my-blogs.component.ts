import { Component, OnInit } from '@angular/core';
import { BlogService, BlogResponseDTO } from '../../../services/blog.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-blogs',
  templateUrl: './my-blogs.component.html',
  styleUrls: ['./my-blogs.component.css']
})
export class MyBlogsComponent implements OnInit {
  blogs: BlogResponseDTO[] = [];
  loading = true;
  deleteInProgress: { [key: string]: boolean } = {};

  constructor(
    private blogService: BlogService,
    private toastr: ToastrService,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadBlogs();
  }

  loadBlogs() {
    this.loading = true;
    this.blogService.getUserBlogs().subscribe({
      next: (response: any) => {
        this.blogs = response.data;
        this.loading = false;
      },
      error: (error: any) => {
        this.loading = false;
        let errorMessage = error.error?.message || 'Failed to load blogs';
        // Remove userId from error message if present
        errorMessage = errorMessage.replace(/for (?:the )?user:\s*[0-9a-f-]+/gi, '').trim();
        errorMessage = errorMessage.replace(/userId[^\s]*/gi, '').trim();
        this.toastr.error(errorMessage);
      }
    });
  }

  viewBlogDetails(blog: BlogResponseDTO) {
    this.router.navigate(['/blog-detail'], { state: { blog } });
  }

  deleteBlog(blogName: string) {
    if (confirm(`Are you sure you want to delete "${blogName}"?`)) {
      this.deleteInProgress[blogName] = true;
      this.blogService.deleteBlog(blogName).subscribe({
        next: (response: any) => {
          this.toastr.success(response.message || 'Deleted');
          this.blogs = this.blogs.filter(b => b.blogName !== blogName);
        },
        error: (error: any) => {
          let errorMessage = error.error?.message || 'Failed to delete blog';
          // Remove userId from error message if present
          errorMessage = errorMessage.replace(/for (?:the )?user:\s*[0-9a-f-]+/gi, '').trim();
          errorMessage = errorMessage.replace(/userId[^\s]*/gi, '').trim();
          this.toastr.error(errorMessage);
        },
        complete: () => {
          this.deleteInProgress[blogName] = false;
        }
      });
    }
  }

  addNewBlog() {
    this.router.navigate(['/add-blog']);
  }
}
