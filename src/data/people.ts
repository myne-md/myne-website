export type AuthorKey = "kyzu" | "kaya";

export interface Author {
  key: AuthorKey;
  name: string;        // display name on the page
  schemaName: string;  // schema.org Person.name
  github: string;      // schema.org Person.sameAs
}

export const people: Record<AuthorKey, Author> = {
  kyzu: {
    key: "kyzu",
    name: "Kyzu",
    schemaName: "Kyzu",
    github: "https://github.com/kyzu-dev",
  },
  kaya: {
    key: "kaya",
    name: "Kaya",
    schemaName: "Kaya",
    github: "https://github.com/kaya-env",
  },
};
