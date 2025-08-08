import { Controller, Get, Param, ParseIntPipe, Post, Query, Search } from '@nestjs/common';
import { PostsService } from './posts.service';
import { Post as PostInterface } from './interfaces/post.interface';

@Controller('posts')
export class PostsController {
    constructor(private readonly postService: PostsService) { }
    @Get()
    findAll(@Query('search') search?: string): PostInterface[] {
        const extractPosts = this.postService.findAll();
        if (search) {
            return extractPosts.filter((singlePost) =>
                singlePost.title.toLowerCase().includes(search.toLowerCase()))
        }

        return extractPosts;
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number): PostInterface {
        return this.postService.findOne(id);

    }

}
