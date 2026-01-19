## 🧠 State Management with NgRx Signal Store

This application uses **NgRx Signal Store** for managing all post-related state in a clean, reactive, and scalable way.

Instead of traditional Redux-style reducers and actions, this project leverages **Angular Signals + NgRx Signal Store** to keep state logic simple, readable, and tightly scoped to the feature.

---

### 📦 Why Signal Store?

Signal Store was chosen because:

* It uses **Angular Signals** for reactivity
* It avoids boilerplate (no reducers, actions, or effects)
* It provides **feature-scoped state**
* It integrates cleanly with RxJS for API calls
* It enables **derived state** using computed signals
* It supports **optimistic UI updates**

This makes the code easier to understand and maintain compared to classic NgRx Store.

---

## 🗂️ Store Location

```
src/app/features/posts/store/posts.store.ts
```

The store is feature-scoped to the **Posts** domain and is provided at the root level.

---

## 🧱 Store State Structure

The store manages the following state:

```ts
interface PostsState {
  posts: Post[];
  likedPostIds: number[];
  loading: boolean;
  error: string | null;
}
```

| Property       | Purpose                                |
| -------------- | -------------------------------------- |
| `posts`        | List of all posts fetched from the API |
| `likedPostIds` | IDs of posts liked by the user         |
| `loading`      | Indicates active API requests          |
| `error`        | Stores API error messages              |

Liked post IDs are persisted in `localStorage` so user preferences remain after refresh.

---

## ⚙️ Store Initialization

```ts
const initialState: PostsState = {
  posts: [],
  likedPostIds: loadLikedPostsFromStorage(),
  loading: false,
  error: null
};
```

* Initializes posts as an empty array
* Loads liked post IDs from `localStorage`
* Sets default UI state for loading and errors

---

## 🧮 Derived State (Computed Signals)

Computed signals automatically update when base state changes.

```ts
likedPosts: computed(() => {
  const ids = likedPostIds();
  return posts().filter(post => ids.includes(post.id));
}),
postsCount: computed(() => posts().length),
likedPostsCount: computed(() => likedPostIds().length)
```

These values are used to:

* Display liked posts page
* Show total post counts
* Update sidebar badges
* Avoid recalculating filters inside components

---

## 🔁 API Integration with `rxMethod`

The store uses `rxMethod` to handle async API calls in a declarative way.

Example: Load all posts

```ts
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
)
```

This pattern:

* Sets loading state
* Calls the API
* Updates store state on success
* Captures errors
* Automatically triggers UI updates

---

## ❤️ Like / Unlike Logic

Likes are handled fully inside the store for centralized state management.

```ts
likePost(id: number): void {
  const currentLiked = store.likedPostIds();
  if (!currentLiked.includes(id)) {
    const updatedLiked = [...currentLiked, id];
    patchState(store, { likedPostIds: updatedLiked });
    saveLikedPostsToStorage(updatedLiked);
  }
}

unlikePost(id: number): void {
  const currentLiked = store.likedPostIds();
  const updatedLiked = currentLiked.filter(postId => postId !== id);
  patchState(store, { likedPostIds: updatedLiked });
  saveLikedPostsToStorage(updatedLiked);
}
```

* Likes update UI instantly (optimistic update)
* Changes persist to `localStorage`
* Components remain stateless

---

## 🧨 CRUD Operations

All post CRUD operations are implemented in the store:

| Method         | Purpose         |
| -------------- | --------------- |
| `loadPosts()`  | Fetch all posts |
| `createPost()` | Add a new post  |
| `updatePost()` | Edit a post     |
| `deletePost()` | Remove a post   |

Each method:

* Updates loading state
* Calls the API via `PostsService`
* Patches store state
* Triggers reactive UI updates

---

## 🔍 UI Helper Method

```ts
isPostLiked(id: number): boolean {
  return store.likedPostIds().includes(id);
}
```

This helper is used by components to:

* Render correct like/unlike UI
* Avoid duplicated logic
* Keep templates clean

---

## 🧩 How Components Use the Store

Components interact with the store using **signals**, not subscriptions.

Example:

```ts
posts = this.postsStore.posts;
likedPosts = this.postsStore.likedPosts;
loading = this.postsStore.loading;
```

And actions are triggered directly:

```ts
this.postsStore.loadPosts();
this.postsStore.likePost(post.id);
this.postsStore.deletePost(post.id);
```

No manual subscriptions.
No state mutation in components.
No prop drilling.

---

## 🎯 Why This Architecture Is Scalable

This approach provides:

* Feature-level state isolation
* Clear separation of concerns
* Minimal boilerplate
* Strong type safety
* Easy testability
* Clean UI reactivity
* Real-world production readiness

It mirrors how modern Angular apps manage state in enterprise environments using **Signals + NgRx**.


