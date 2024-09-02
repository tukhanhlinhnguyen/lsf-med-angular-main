import { Component } from '@angular/core';
import { BlogsService } from 'src/app/services/blogs.service';
import { Post } from 'src/app/models/post.model';

@Component({
  selector: 'app-blog-widget',
  templateUrl: './blog-widget.component.html',
  styleUrls: ['./blog-widget.component.scss']
})
export class BlogWidgetComponent {
  constructor(private blogsService: BlogsService){}
  blogPosts: Post[] = [];

  async ngOnInit() {
    let blogPosts = await this.blogsService.blogPosts
    blogPosts.subscribe(
      (res:any) =>{
        this.blogPosts = res
      }
    )
  }

}
