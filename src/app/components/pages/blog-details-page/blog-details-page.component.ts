import { Component } from '@angular/core';
import { BlogsService } from 'src/app/services/blogs.service';
import { Apollo, gql } from 'apollo-angular';

@Component({
  selector: 'app-blog-details-page',
  templateUrl: './blog-details-page.component.html',
  styleUrls: ['./blog-details-page.component.scss']
})
export class BlogDetailsPageComponent {
    blogPosts:any

    html = '<figure class=\"wp-block-image\"><img decoding=\"async\" src=\"http://lsf.societe-kali.fr/wp-content/uploads/2024/08/mindfulness-printed-paper-near-window-scaled-1.jpg\" alt=\"mindfulness printed paper near window\"/></figure>\n\n<h2 class=\"wp-block-heading\">The Significance of Small Acts</h2>\n\n<p>Every day, we encounter countless moments that go unnoticed. From a friendly smile from a stranger to the aroma of your morning coffee, these small acts hold the potential to bring joy and meaning to our lives.</p>\n\n<h2 class=\"wp-block-heading\">Connecting with Others</h2>\n\n<p>In a world increasingly dominated by technology, it&#8217;s essential to cherish face-to-face interactions. Simple gestures like a conversation with a friend or helping a neighbor can significantly enhance our sense of community and belonging.</p>\n\n<h2 class=\"wp-block-heading\">Mindfulness in Daily Routines</h2>\n\n<p>Being present in everyday activities can drastically improve our quality of life. Mindfulness practices, such as focusing on the sensations while walking or savoring a meal, allow us to appreciate the present moment and reduce stress.</p>\n\n<p>By acknowledging and valuing these everyday moments, we can build a more fulfilling and balanced life amidst the chaos of modern living. Each small act contributes to a tapestry of experiences that define our existence.</p>'

    constructor(private blogsService: BlogsService, private readonly apollo: Apollo){}

    async ngOnInit() {
      this.blogPosts = await this.blogsService.blogPosts
      console.log('this.blogPosts:', this.blogPosts)
      this.blogPosts.subscribe(
        (res:any) =>{
          console.log('res:', res)

        }
      )
    }
}
