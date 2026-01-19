import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap } from 'rxjs';
import { Post, CreatePostDto, UpdatePostDto } from '../../../core/models/posts.model';
import { PostsService } from '../../../core/services/posts-service';

interface PostsState {
  posts: Post[];
  likedPostIds: number[];
  loading: boolean;
  error: string | null;
}

const LIKED_POSTS_KEY = 'likedPostIds';

function loadLikedPostsFromStorage(): number[] {
  const stored = localStorage.getItem(LIKED_POSTS_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveLikedPostsToStorage(ids: number[]): void {
  localStorage.setItem(LIKED_POSTS_KEY, JSON.stringify(ids));
}

const initialState: PostsState = {
  posts: [],
  likedPostIds: loadLikedPostsFromStorage(),
  loading: false,
  error: null
};

export const PostsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ posts, likedPostIds }) => ({
    likedPosts: computed(() => {
      const ids = likedPostIds();
      return posts().filter(post => ids.includes(post.id));
    }),
    postsCount: computed(() => posts().length),
    likedPostsCount: computed(() => likedPostIds().length)
  })),
  withMethods((store, postsService = inject(PostsService)) => ({
    loadPosts: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { loading: true, error: null })),
        switchMap(() => postsService.getAllPosts()),
        tap({
          next: (response) => patchState(store, { 
            posts: response.posts, 
            loading: false 
          }),
          error: (error) => patchState(store, { 
            error: error.message, 
            loading: false 
          })
        })
      )
    ),

    likePost(id: number): void {
      const currentLiked = store.likedPostIds();
      if (!currentLiked.includes(id)) {
        const updatedLiked = [...currentLiked, id];
        patchState(store, { likedPostIds: updatedLiked });
        saveLikedPostsToStorage(updatedLiked);
      }
    },

    unlikePost(id: number): void {
      const currentLiked = store.likedPostIds();
      const updatedLiked = currentLiked.filter(postId => postId !== id);
      patchState(store, { likedPostIds: updatedLiked });
      saveLikedPostsToStorage(updatedLiked);
    },

    createPost: rxMethod<CreatePostDto>(
      pipe(
        tap(() => patchState(store, { loading: true })),
        switchMap((dto) => postsService.createPost(dto)),
        tap({
          next: (newPost) => {
            const currentPosts = store.posts();
            patchState(store, { 
              posts: [newPost, ...currentPosts], 
              loading: false 
            });
          },
          error: (error) => patchState(store, { 
            error: error.message, 
            loading: false 
          })
        })
      )
    ),

    updatePost: rxMethod<{ id: number; data: UpdatePostDto }>(
      pipe(
        tap(() => patchState(store, { loading: true })),
        switchMap(({ id, data }) => postsService.updatePost(id, data)),
        tap({
          next: (updatedPost) => {
            const currentPosts = store.posts();
            const updatedPosts = currentPosts.map(post => 
              post.id === updatedPost.id ? updatedPost : post
            );
            patchState(store, { 
              posts: updatedPosts, 
              loading: false 
            });
          },
          error: (error) => patchState(store, { 
            error: error.message, 
            loading: false 
          })
        })
      )
    ),

    deletePost: rxMethod<number>(
      pipe(
        tap(() => patchState(store, { loading: true })),
        switchMap((id) => postsService.deletePost(id)),
        tap({
          next: (deletedPost) => {
            const currentPosts = store.posts();
            const updatedPosts = currentPosts.filter(post => post.id !== deletedPost.id);
            patchState(store, { 
              posts: updatedPosts, 
              loading: false 
            });
          },
          error: (error) => patchState(store, { 
            error: error.message, 
            loading: false 
          })
        })
      )
    ),

    isPostLiked(id: number): boolean {
      return store.likedPostIds().includes(id);
    }
  }))
);