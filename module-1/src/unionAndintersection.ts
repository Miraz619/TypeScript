//unioin
type A = string;

type B = number;

type C = A | B;

let name: C = 34;

//Intersection

type User = {
  id: number;
  name: string;
};

type WithLoading = {
  isLoading: boolean;
};

type userWithLoading = User & WithLoading;

const user: userWithLoading = {
  id: 32,
  name: "ashik",
  isLoading: false,
};
