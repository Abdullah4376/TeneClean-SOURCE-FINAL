declare module "*.jsx" {
  const Component: React.ComponentType<any>;
  export default Component;
}
declare module "*.module.css" {
  const classes: { [key: string]: string };
  export default classes;
}
declare module "aos";
