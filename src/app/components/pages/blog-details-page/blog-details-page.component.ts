import { Component } from '@angular/core';
import { BlogsService } from 'src/app/services/blogs.service';
import { Apollo, gql } from 'apollo-angular';
import { ActivatedRoute, Router } from '@angular/router';
import { mergeMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Post } from 'src/app/models/post.model';


@Component({
  selector: 'app-blog-details-page',
  templateUrl: './blog-details-page.component.html',
  styleUrls: ['./blog-details-page.component.scss']
})
export class BlogDetailsPageComponent {
    blogPost:any;
    content:any;

    constructor(
      private blogsService: BlogsService,
      private readonly apollo: Apollo,
      private router: Router,
      private route: ActivatedRoute,
      private sanitizer: DomSanitizer
    ){}

    async ngOnInit() {
      this.route.params.pipe(
        mergeMap((params:any) => {
          if (!params.id) {
            this.router.navigate(['/pages/dashboard/orders']);
            return of(null);
          }
          return this.blogsService.getBlogPostById(params.id);
        })
    ).subscribe(post => {
      this.blogPost = post;
      this.content=this.sanitizer.bypassSecurityTrustHtml(this.blogPost.content)
    });

    }
}
