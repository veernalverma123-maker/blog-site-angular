import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BlogResponseDTO } from '../../../services/blog.service';

@Component({
  selector: 'app-blog-detail',
  templateUrl: './blog-detail.component.html',
  styleUrls: ['./blog-detail.component.css']
})
export class BlogDetailComponent implements OnInit {
  blog: BlogResponseDTO | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const blogData = window.history.state?.blog;
      if (blogData) {
        this.blog = blogData;
      } else {
        this.router.navigate(['/my-blogs']);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/my-blogs']);
  }
}
