//A simple Pokemon class to hold name and type(s)
export default class Pokemon {
  constructor(name = "", type = []) {
    this.name = name;
    this.type = type; 
  }
}