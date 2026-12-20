/** Public `lsc info --typed` schema 2. Crosscheck never imports LemmaScript internals. */

export type Ty =
  | { kind: "bool" }
  | { kind: "nat"; big?: boolean }
  | { kind: "int"; big?: boolean }
  | { kind: "real" }
  | { kind: "string"; values?: string[] }
  | { kind: "void" }
  | { kind: "array"; elem: Ty }
  | { kind: "tuple"; elems: Ty[] }
  | { kind: "map"; key: Ty; value: Ty; record?: boolean }
  | { kind: "set"; elem: Ty }
  | { kind: "optional"; inner: Ty; absent?: "undefined" | "null"; fromNullish?: true }
  | { kind: "user"; name: string; args?: Ty[] }
  | { kind: "fn"; params: Ty[]; result: Ty }
  | { kind: "unknown" };

export interface TExpr {
  kind: string;
  ty?: Ty;
  [key: string]: unknown;
}

export interface FieldInfo {
  name: string;
  type: Ty;
  optionalKey?: boolean;
}

export interface TypeDeclInfo {
  name: string;
  typeParams?: string[];
  kind: "string-union" | "discriminated-union" | "record" | "alias" | "opaque";
  values?: string[];
  discriminant?: string;
  variants?: { name: string; fields: FieldInfo[] }[];
  fields?: FieldInfo[];
  aliasOfTy?: Ty;
}

export interface TypedParam {
  name: string;
  ty: Ty;
}

export interface TypedFunction {
  name: string;
  exported: boolean;
  typeParams: string[];
  params: TypedParam[];
  returnTy: Ty;
  requires: TExpr[];
  ensures: TExpr[];
  decreases: TExpr | null;
  contract: string[];
  isPure: boolean;
  forcePure: boolean;
  autohavoc: boolean;
  bodyKinds: string[];
}

export interface TypedConst {
  name: string;
  ty: Ty;
  value: TExpr;
}

export interface TypedInfo {
  schema: number;
  lemmascript: string;
  file: string;
  backendDirective: string | null;
  typeDecls: TypeDeclInfo[];
  externs: unknown[];
  constants: TypedConst[];
  functions: TypedFunction[];
  classes: { name: string; fields: { name: string; ty: Ty }[]; methods: TypedFunction[] }[];
  dafny: { emittedNames?: Record<string, string>; error?: string };
}
