// Shapes of the data returned by https://randomuser.me/api/

// A union has to be a type alias; interfaces can only describe object shapes.
export type Gender = "male" | "female";

export interface PersonName {
  title: string;
  first: string;
  last: string;
}

export interface Location {
  street: {
    number: number;
    name: string;
  };
  city: string;
  state: string;
  country: string;
  // Numeric in some countries (e.g. 14426), alphanumeric in others (e.g. "SW1A 1AA").
  postcode: number | string;
  coordinates: {
    latitude: string;
    longitude: string;
  };
  timezone: {
    offset: string;
    description: string;
  };
}

export interface Login {
  uuid: string;
  username: string;
  password: string;
  salt: string;
  md5: string;
  sha1: string;
  sha256: string;
}

// Used for both date of birth and registration date.
export interface DateWithAge {
  date: string;
  age: number;
}

export interface NationalId {
  name: string;
  value: string | null;
}

export interface Picture {
  large: string;
  medium: string;
  thumbnail: string;
}

export interface RandomUser {
  gender: Gender;
  name: PersonName;
  location: Location;
  email: string;
  login: Login;
  dob: DateWithAge;
  registered: DateWithAge;
  phone: string;
  cell: string;
  id: NationalId;
  picture: Picture;
  nat: string;
}

export interface ResponseInfo {
  seed: string;
  results: number;
  page: number;
  version: string;
}

// On success the API sends results + info; when it fails it sends only { error: "..." }.
export interface RandomUserResponse {
  results?: RandomUser[];
  info?: ResponseInfo;
  error?: string;
}
