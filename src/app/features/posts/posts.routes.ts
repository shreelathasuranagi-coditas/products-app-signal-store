import { Routes } from '@angular/router';

export const POSTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/posts-dashboard/posts-dashboard')
      .then(m => m.PostsDashboardComponent),
    children: [
      {
        path: '',
        loadComponent: () => import('./components/posts-list/posts-list')
          .then(m => m.PostsListPageComponent)
      },
      {
        path: 'liked',
        loadComponent: () => import('./pages/liked-posts/liked-posts')
          .then(m => m.LikedPostsComponent)
      },
      {
        path: 'create',
        loadComponent: () => import('./pages/create-posts/create-posts')
          .then(m => m.CreatePostComponent)
      }
    ]
  }
];