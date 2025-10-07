declare module "*.css" {
  // The content of a CSS side-effect import is generally
  // an empty module, but we must declare it to satisfy TypeScript.
  const content: never;
  export default content;

  // If using CSS Modules, you might use:
  // const classes: { [key: string]: string };
  // export default classes;
}
