//variable decalaration
// let user : string = "hello"
// console.log(user)


// let userId : number = 3444;
// console.log(userId)

//Array

// const arr : number[] = [23,45,55,4,33,3]
// console.log(arr)

// const MulDArr : number[][] = [[234,344],[2334,433]]
// console.log(MulDArr);

// Tuples
// A tuple is an array with a fixed length and specific types at specific positions.

// const tup: [number, string] = [34, "232"];
// console.log(tup);

// const MulDtup: [[number, string],
//   [string, number]] = [[34, "232"],["23", 566]];
// console.log(MulDtup);

//enums

// enum role{
// user,  //0
// admin, //1
// moderator, //2
// }
// const myrole: role = role.admin
// console.log(myrole); //1


// Composing Types: Union, Intersection, & Literal Types

// 1.Or (|)
// let user : string | number ;
// user = "manoj"
// user = 2830769
// console.log(user)

// 2.and (&)
// type user2 = {name : string}
// type user2Id = {id  :number};

// type entity = user2 & user2Id;

// const post : entity = {
//   name : "manoj",
//   id : 23848,
// }

// console.log(post);


//3. Literal Types
// Restricts a variable to exact, specific values rather than broad types like string or number. Almost always paired with unions.

// type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
// type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;

// let method: HttpMethod = "GET";
// method = "PATCH"; // ❌ Error: Type '"PATCH"' is not assignable to type 'HttpMethod'


// Interfaces & Type Aliases
// Both let you name and reuse object shapes, making your code self-documenting.

// 1.interfaces

// interface dog{
//   food: string,
//   age: number,
// }
// let doginfo : dog = {
//   food : "mutton",
//   age:2
// }
// interface animal extends dog{
//   category : string,
//   exists: number,
// }

// let animalinfo : animal ={
//   category : "mamals",
//   exists : 3654376,
//   food : "pie"
// }
// interface animal {    // this will add to the original animal interface
//   habitat: string
// }
// console.log(doginfo)
// console.log(animalinfo)


// 2.Type alias
// Type Alias: Creates a custom name for any type—objects, primitives, unions, tuples, or functions.

// type animal = string
// const animalinfo : animal = "bear"

// // type animal = number ; -  cant do this as it does not overload it and throws an error
// type user = {
//   userId : number,
//   name : string,
//   emailId: string 
// }

// const userinfo : user ={
//   userId :345,
//   name : "manoj",
//   emailId : "manojbendkev@gmail.com"
// }

// type global =  {animal : animal} & user;  //we can't use primitive varible type while intersecting them both... we have to use {} to put the primitive variable into it
// const globalInfo : global ={
//   animal : "goriilaa",
//   userId :345,
//   name : "manoj",
//   emailId : "manojbendkev@gmail.com"
// }
// console.log(globalInfo)
// console.log(userinfo);
// console.log(animalinfo)



// 1. Optional (?) & Readonly (readonly) Properties
// Optional Properties (?): The property may be omitted (its type becomes Type | undefined).

// Readonly Properties (readonly): Can only be set when the object is first created; reassigning it later triggers a compile-time error.

// interface Course {
//   readonly id: string;      // Cannot be modified after creation
//   title: string;
//   description?: string;     // Optional property
// }

// const tsCourse: Course = {
//   id: "ts-101",
//   title: "TypeScript Mastery",
// };

// tsCourse.title = "Advanced TS"; // ✅ Allowed
// tsCourse.id = "ts-102";         // ❌ Error: Cannot assign to 'id' because it is a read-only property.


// Nested Objects & Object Shape Validation
// Nested Objects
// You can nest object types inline or break them into smaller, reusable interfaces/types (breaking them out is cleaner and gives clearer error messages).

// TypeScript
// interface Address {
//   city: string;
//   pinCode: string;
// }

// interface Student {
//   name: string;
//   address: Address; // Nested interface
//   skills: {
//     primary: string;
//     yearsOfExperience: number;
//   }; // Inline nested object
// }

// Parameter Types & Return Types
// In TypeScript, you annotate parameters right after their names, and the return type right after the parameter list. While TS can often infer the return type, explicitly annotating it catches accidental wrong returns inside complex functions.

// function hello (name :string, greeting : string) :string {
//  return `${greeting} ${name}`
// }
// console.log(hello("manoj","hello"))


// Optional (?), Default, & Rest Parameters
// Optional Parameters (?): Must come after all required parameters. Inside the function, its type is Type | undefined.

// TypeScript
// function greet(name: string, title?: string): string {
//   return title ? `Hello, ${title} ${name}` : `Hello, ${name}`;
// }
// Default Parameters: Automatically become optional to the caller, and TypeScript infers their type from the default value. Unlike ? parameters, default parameters can appear anywhere (though trailing is still cleaner).

// TypeScript
// function applyDiscount(price: number, discount = 0.1): number {
//   return price * (1 - discount);
// }
// applyDiscount(100);      // 90
// applyDiscount(100, 0.2); // 80


// Rest Parameters (...): Collects an arbitrary number of arguments into a typed array. Must be the last parameter.

// TypeScript
// function sumAll(...numbers: number[]): number {
//   return numbers.reduce((acc, n) => acc + n, 0);
// }
// sumAll(1, 2, 3, 4); // 10


// Arrow Functions

// const greeting  = (name :string) : string =>{
//   return `Hellloo ${name}`
// }
// console.log(greeting("Manoj"));


// Function Type Expressions & Callback Typing
// When passing functions as arguments (callbacks) or storing functions in variables/interfaces, you define the function's signature using (param: Type) => ReturnType.

// type mathfunc = (a : number, b : number)=>number ;
// const add : mathfunc = (a,b) => a + b;
// console.log(add(30,45))

// function fetchData(url: string, onSuccess: (data: string) => void): void {
//   const response = `Data from ${url}`;
//   onSuccess(response);
// }

// fetchData("/api/users", (data) => {
//   console.log(data.toUpperCase()); // 'data' is inferred as string
// });


// Function Overloads
// Sometimes a single function accepts different combinations of argument types and returns different types depending on what was passed in. Function overloads let you declare multiple call signatures above a single shared implementation.

// 1. Overload signatures (what callers see)
// function formatDate(timestamp: number): string;
// function formatDate(year: number, month: number, day: number): string;

// // 2. Implementation signature (must cover all overloads; hidden from callers)
// function formatDate(yearOrTimestamp: number, month?: number, day?: number): string {
//   if (month !== undefined && day !== undefined) {
//     return `${yearOrTimestamp}-${month}-${day}`;
//   }
//   return new Date(yearOrTimestamp).toISOString();
// }

// formatDate(1700000000000);     // ✅ Matches overload 1
// formatDate(2026, 11, 20);      // ✅ Matches overload 2
// formatDate(2026, 11);          // ❌ Error: No overload expects 2 arguments!



// ** Generics
// Generics act as type variables (commonly <T>, <U>, <K>, <V>). They let you write a single reusable function, interface, or type that captures the exact type passed in and preserves it throughout the output.

// Generic Functions
// You declare the type parameter in angle brackets <T> right before the function's parameter list.

// TypeScript
// function getFirstElement<T>(items: T[]): T | undefined {
//   return items[0];
// }

// // TypeScript automatically infers T from the argument!
// const firstNum = getFirstElement([10, 20, 30]);       // inferred as number | undefined
// const firstUser = getFirstElement(["Alice", "Bob"]);  // inferred as string | undefined

// // Or pass the type explicitly when needed (e.g., empty arrays):
// const empty = getFirstElement<boolean>([]);            // boolean | undefined


// Generic Interfaces & Generic Types
// Just like functions, interface and type declarations can accept type parameters to build flexible data structures.

// TypeScript
// // Generic Interface
// interface Box<T> {
//   contents: T;
//   label: string;
// }

// const numberBox: Box<number> = { contents: 42, label: "Answer" };
// const userBox: Box<{ name: string }> = { contents: { name: "Madhav" }, label: "Profile" };

// // Generic Type Alias
// type Pair<T> = [T, T];
// const coordinates: Pair<number> = [17.385, 78.4867];

// Multiple Generic Parameters
// You can accept as many type parameters as needed, separated by commas, to represent relationships between different inputs and outputs.

// TypeScript
// function mergeObjects<T, U>(objA: T, objB: U): T & U {
//   return { ...objA, ...objB };
// }

// const merged = mergeObjects({ id: 1 }, { role: "Admin" });
// // merged is inferred as { id: number } & { role: string }
// console.log(merged.id, merged.role); // ✅ Full autocomplete on both!



// Generic Constraints (extends)
// By default, a generic <T> could be anything (even number or null), so TypeScript won't let you access .length or .id on T. Constraints (extends) restrict T to types that guarantee a minimum shape.

// TypeScript
// interface HasLength {
//   length: number;
// }

// // T can be ANY type, as long as it has a numeric 'length' property
// function logLength<T extends HasLength>(item: T): T {
//   console.log(`Length: ${item.length}`);
//   return item;
// }

// logLength("Hello");        // ✅ string has .length
// logLength([1, 2, 3]);      // ✅ array has .length
// logLength({ length: 10 }); // ✅ object has .length
// logLength(123);            // ❌ Error: Argument of type 'number' is not assignable to parameter of type 'HasLength'

// function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
//   return obj[key];
// }

// const user = { id: 101, name: "Batman" };
// getProperty(user, "name"); // ✅ Returns string
// getProperty(user, "age");  // ❌ Error: Argument of type '"age"' is not assignable to parameter of type '"id" | "name"'


// Default Generic Types
// Just like default function parameters, you can give a generic parameter a fallback type using =. If the caller doesn't specify one, TypeScript uses the default.

// TypeScript
// interface PaginatedList<T = string> {
//   items: T[];
//   total: number;
//   page: number;
// }

// const tagsPage: PaginatedList = { items: ["ts", "react"], total: 2, page: 1 }; // T defaults to string
// const scoresPage: PaginatedList<number> = { items: [95, 88], total: 2, page: 1 }; // Overrides default

// . Reusable API Response Types (Real-World Pattern)
// In full-stack apps, every backend endpoint usually shares the same outer envelope (success, message, data, error), while only the data payload changes per endpoint. Generics eliminate repeating that wrapper:

// TypeScript
// interface ApiResponse<TData = null> {
//   success: boolean;
//   message: string;
//   data: TData;
//   timestamp: string;
// }

// interface Course {
//   id: string;
//   title: string;
//   price: number;
// }

// // Reusing the exact same wrapper for completely different endpoints:
// type CourseDetailResponse = ApiResponse<Course>;
// type CourseListResponse = ApiResponse<Course[]>;
// type DeleteCourseResponse = ApiResponse; // Uses default TData = null

// async function fetchCourse(id: string): Promise<CourseDetailResponse> {
//   const res = await fetch(`/api/courses/${id}`);
//   return res.json();
// }



// typeof Guards
// Best for narrowing JavaScript primitives ("string", "number", "boolean", "bigint", "symbol", "undefined", "object", "function").

// TypeScript
// function formatValue(val: string | number): string {
//   if (typeof val === "string") {
//     return val.trim().toUpperCase(); // TS knows 'val' is string here
//   }
//   return val.toFixed(2);             // TS knows 'val' is number here
// }
// (JavaScript quirk to watch out for: typeof null === "object", so typeof x === "object" doesn't rule out null unless you also check x !== null.)

// instanceof Guards
// Checks whether an object was created by a specific class constructor (via its prototype chain).

// TypeScript
// function parseDate(input: Date | string): Date {
//   if (input instanceof Date) {
//     return input;              // TS knows 'input' is a Date instance
//   }
//   return new Date(input);      // TS knows 'input' is a string
// }


// The in Operator
// Checks whether a property name exists on an object—ideal when distinguishing between two different plain object shapes or interfaces that don't share a class constructor.

// TypeScript
// type EmailNotification = { recipientEmail: string; subject: string };
// type SmsNotification = { phoneNumber: string; text: string };

// function send(notif: EmailNotification | SmsNotification) {
//   if ("recipientEmail" in notif) {
//     console.log(`Emailing ${notif.recipientEmail}: ${notif.subject}`);
//   } else {
//     console.log(`Texting ${notif.phoneNumber}: ${notif.text}`);
//   }
// }

// Equality Checks (===, !==, ==, !=)
// TypeScript tracks equality checks to rule out impossible values—including filtering out null and undefined.

// TypeScript
// function compare(x: string | number, y: string | boolean) {
//   if (x === y) {
//     // The ONLY type common to both x and y is 'string'
//     console.log(x.toUpperCase(), y.toLowerCase());
//   }
// }

// function printName(name: string | null | undefined) {
//   if (name != null) { 
//     // Loose inequality (!= null) rules out BOTH null and undefined at once!
//     console.log(name.toUpperCase());
//   }
// }


// Discriminated Unions (Tagged Unions)
// One of the most important patterns in production TypeScript. Every member of a union shares a common literal property (the "discriminant", e.g., status, type, or kind). Checking that single property narrows the entire object cleanly.

// TypeScript
// type LoadingState = { status: "loading" };
// type SuccessState = { status: "success"; data: string[] };
// type ErrorState   = { status: "error"; errorMessage: string };

// type RequestState = LoadingState | SuccessState | ErrorState;

// function renderUI(state: RequestState) {
//   switch (state.status) {
//     case "loading":
//       return "Spinner...";
//     case "success":
//       return state.data.join(", "); // TS knows 'data' exists!
//     case "error":
//       return `Failed: ${state.errorMessage}`; // TS knows 'errorMessage' exists!
//   }
// }

// Dictionary / Map Construction (Record<K, T>)
// Record<K, T> builds an object type whose property keys are K and whose property values are T. It is much cleaner than writing index signatures ({ [key: string]: Value }) and enforces exhaustive keys when K is a union.

// TypeScript
// type Role = "admin" | "instructor" | "student";

// interface Permissions {
//   canEdit: boolean;
//   canDelete: boolean;
// }

// // Every single Role MUST be present as a key!
// const rolePermissions: Record<Role, Permissions> = {
//   admin: { canEdit: true, canDelete: true },
//   instructor: { canEdit: true, canDelete: false },
//   student: { canEdit: false, canDelete: false },
// };
// 4. Function Introspection Utilities (ReturnType & Parameters)
// These extract types directly from existing functions—especially useful when working with third-party libraries that didn't export their internal types. (Remember: pass typeof fn, not fn itself, because utility types operate on types, not runtime values.)

// ReturnType<T>: Extracts the return type of a function type T.

// Parameters<T>: Extracts the parameter types of a function type T as a tuple.

// TypeScript
// function createSession(userId: string, expiresInSeconds: number, rememberMe: boolean) {
//   return {
//     token: `tok_${userId}`,
//     expiresAt: Date.now() + expiresInSeconds * 1000,
//     persistent: rememberMe,
//   };
// }

// // Extracts: { token: string; expiresAt: number; persistent: boolean }
// type Session = ReturnType<typeof createSession>;

// // Extracts tuple: [userId: string, expiresInSeconds: number, rememberMe: boolean]
// type CreateSessionArgs = Parameters<typeof createSession>;

// function logAndCreateSession(...args: CreateSessionArgs): Session {
//   console.log("Creating session with args:", args);
//   return createSession(...args);
// }


// Property Selection Utilities (Pick & Omit)
// Pick<T, K>: Constructs a new type by keeping only the specified keys K from T.

// Omit<T, K>: Constructs a new type by removing the specified keys K from T (the exact opposite of Pick).

// TypeScript
// // Pick: Only keep 'id' and 'name' for a lightweight UI card
// type UserPreview = Pick<User, "id" | "name">;
// // Result: { id: string; name: string }

// // Omit: Strip server-generated 'id' when creating a brand new user
// type CreateUserDTO = Omit<User, "id">;
// // Result: { name: string; email: string; bio?: string }
// Rule of thumb: Use Pick when you want a small subset (1–3 fields) of a large interface; use Omit when you want almost everything except 1–2 fields (like omitting id, createdAt, or passwordHash).


// Property Modifier UtilitiesUtility TypeWhat It DoesCommon Use CasePartial<T>Makes all properties of T optional (?).PATCH / update endpoints where only changed fields are sent.Required<T>Makes all properties of T required (removes ?).Ensuring a config or form object has every optional field filled before saving.Readonly<T>Marks all properties of T as readonly.Immutable state objects (e.g., Redux/React state) that shouldn't be mutated directly.TypeScript// 1. Partial<T>: All fields become optional
// function updateUser(id: string, updates: Partial<User>) {
//   // Can pass { name: "Madhav" } without needing id or email
// }

// // 2. Required<T>: 'bio' is no longer optional
// const completeProfile: Required<User> = {
//   id: "u1",
//   name: "Madhav",
//   email: "m@example.com",
//   bio: "Full-stack dev", // ❌ Error if omitted!
// };

// // 3. Readonly<T>: Prevents mutation
// const frozenUser: Readonly<User> = { id: "u1", name: "Madhav", email: "m@example.com" };
// // frozenUser.name = "Batman"; // ❌ Error: Cannot assign to 'name' because it is a read-only property.




