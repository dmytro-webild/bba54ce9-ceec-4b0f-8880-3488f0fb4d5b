export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/podcast', label: 'Listen to Podcast', pageFile: 'PodcastPage' },
  { path: '/books', label: 'Books', pageFile: 'BooksPage' },
];
