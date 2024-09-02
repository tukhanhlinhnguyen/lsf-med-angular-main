import { Component } from '@angular/core';
import { BlogsService } from 'src/app/services/blogs.service';
import { Post } from 'src/app/models/post.model';

@Component({
  selector: 'app-blog-grid-page',
  templateUrl: './blog-grid-page.component.html',
  styleUrls: ['./blog-grid-page.component.scss']
})
export class BlogGridPageComponent {
  constructor(private blogsService: BlogsService){}
  blogPosts:Post[] = [];

  async ngOnInit() {
    let blogPosts = await this.blogsService.blogPosts
    blogPosts.subscribe(
      (res:any) =>{
        this.blogPosts = res
      }
    )
  }
}
