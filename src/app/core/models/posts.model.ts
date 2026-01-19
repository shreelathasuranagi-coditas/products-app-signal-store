export interface Post {
    id: number;
    title: string;
    body: string;
    tags: string[];
    reactions: {
      likes: number;
      dislikes: number;
    };
    views: number;
    userId: number;
  }
  
  export interface PostsResponse {
    posts: Post[];
    total: number;
    skip: number;
    limit: number;
  }
  
  export interface CreatePostDto {
    title: string;
    body: string;
    userId: number;
  }
  
  export interface UpdatePostDto {
    title?: string;
    body?: string;
  }