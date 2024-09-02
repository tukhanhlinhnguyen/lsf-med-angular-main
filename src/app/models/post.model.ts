export class Post {
  constructor(
      public id: string,
      public title: string,
      public date: string,
      public content: string,
      public excerpt: string,
      public author: any, 
      public mediaItemUrl: string
  ) {
  }

}
