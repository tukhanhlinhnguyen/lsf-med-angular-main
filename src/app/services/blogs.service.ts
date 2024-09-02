import { Injectable } from '@angular/core';
import { Post } from 'src/app/models/post.model';
import { Apollo, gql } from 'apollo-angular';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BlogsService {
  constructor(private readonly apollo: Apollo) { }


  private mapToPost(posts: any) {
    return posts.map((post:any) => new Post(
      post.id,
      post.title,
      post.date,
      post.content,
      post.excerpt,
      post.author.node.name,
      post.featuredImage.node.mediaItemUrl
  ));
  }

  public get blogPosts(): any {
    const GET_BLOGS = gql`
  {
  posts {
    nodes {
      id
      title
      date
			content
      excerpt
      author {
        node {
          name
        }
      }
      featuredImage {
        node {
          mediaItemUrl
        }
      }
    }
  }
}
`;
return this.apollo.query({
      query: GET_BLOGS,
    }).pipe(
      map((result:any) => this.mapToPost(result.data.posts.nodes)))
  }
}
