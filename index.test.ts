import { describe, it, expect } from "vitest";
import {
    sumArray,
    duplicateElements,
    lengthOfAllStrings,
    sumOf2DArrays,
    attributeAtKey,
    doesAttributeExist,
    listOfKeys,
    setToTrueIfInList,
    sumOfObjectLists,
} from "./index";

const sameMembers = (arr1: any[], arr2: any[]) => {
  return (
    arr1.length === arr2.length &&
    arr1.every((item) => arr2.includes(item)) &&
    arr2.every((item) => arr1.includes(item))
  );
};

describe("List Tests", () => {
    it("sumArray", () => {
        // Test with positive integers
        expect(sumArray([1, 2, 3])).toBe(6);
        // Test with a mix of positive and negative numbers
        expect(sumArray([10, -5, 2])).toBe(7);
        // Test with an empty array
        expect(sumArray([])).toBe(0);
        // Test with an array containing zero
        expect(sumArray([5, 0, -2])).toBe(3);
    });

    it("duplicateElements", () => {
        // Test with a simple array
        expect(duplicateElements([1, 2])).toEqual([1, 1, 2, 2]);
        // Test with a longer array
        expect(duplicateElements([5, 10, 15])).toEqual([5, 5, 10, 10, 15, 15]);
        // Test with an empty array
        expect(duplicateElements([])).toEqual([]);
        // Test with a single element array
        expect(duplicateElements([99])).toEqual([99, 99]);
    });

    it("lengthOfAllStrings", () => {
        // Test with a standard array of strings
        expect(lengthOfAllStrings(["hello", "world"])).toBe(10);
        // Test with an array including an empty string
        expect(lengthOfAllStrings(["a", "b", "", "c"])).toBe(3);
        // Test with an empty array
        expect(lengthOfAllStrings([])).toBe(0);
        // Test with an array of single-character strings
        expect(lengthOfAllStrings(["x", "y", "z"])).toBe(3);
    });

    it("sumOf2DArrays", () => {
        // Test with a standard 2D array
        expect(sumOf2DArrays([[1, 2], [3, 4]])).toBe(10);
        // Test with inner arrays of different lengths
        expect(sumOf2DArrays([[1], [2, 3], [4, 5, 6]])).toBe(21);
        // Test with negative numbers
        expect(sumOf2DArrays([[-1, -2], [5, 0]])).toBe(2);
        // Test with an empty 2D array
        expect(sumOf2DArrays([])).toBe(0);
        // Test with a 2D array containing empty inner arrays
        expect(sumOf2DArrays([[1, 2], [], [3]])).toBe(6);
    });
});

describe("Object Tests", () => {
    it("attributeAtKey", () => {
        const obj = { name: "Alice", city: "New York" };
        // Test with a valid key
        expect(attributeAtKey(obj, "name")).toBe("Alice");
        // Test with another valid key
        expect(attributeAtKey(obj, "city")).toBe("New York");
        // Test with a key that does not exist
        expect(attributeAtKey(obj, "age")).toBe("");
        // Test with an empty object
        expect(attributeAtKey({}, "anyKey")).toBe("");
    });

    it("doesAttributeExist", () => {
        const obj = { a: "1", b: "2" };
        // Test with a key that exists
        expect(doesAttributeExist(obj, "a")).toBe(true);
        // Test with a key that does not exist
        expect(doesAttributeExist(obj, "c")).toBe(false);
        // Test with an empty object
        expect(doesAttributeExist({}, "a")).toBe(false);
    });

    it("listOfKeys", () => {
        // Test with a standard object
        expect(sameMembers(listOfKeys({ name: "Bob", age: "30" }), ["name", "age"])).toBe(true);
        // Test with a different object
        expect(sameMembers(listOfKeys({ a: "x", b: "y", c: "z" }), ["a", "b", "c"])).toBe(true);
        // Test with an empty object
        expect(listOfKeys({})).toEqual([]);
    });

    it("setToTrueIfInList", () => {
        // Test with a list where some keys are in the object
        let obj1 = { a: false, b: false, c: false };
        let data1 = ["a", "c"];
        expect(setToTrueIfInList(obj1, data1)).toEqual({ a: true, b: false, c: true });

        // Test with a list where no keys are in the object
        let obj2 = { x: false, y: false };
        let data2 = ["z", "w"];
        expect(setToTrueIfInList(obj2, data2)).toEqual({ x: false, y: false });

        // Test with an empty data list
        let obj3 = { a: false };
        let data3: string[] = [];
        expect(setToTrueIfInList(obj3, data3)).toEqual({ a: false });

        // Test with an empty object
        let obj4 = {};
        let data4 = ["a", "b"];
        expect(setToTrueIfInList(obj4, data4)).toEqual({});
    });

    it("sumOfObjectLists", () => {
        // Test with a standard object
        const obj1 = { a: [1, 2, 3], b: [4, 5] };
        expect(sumOfObjectLists(obj1)).toBe(15);

        // Test with an object that includes an empty list
        const obj2 = { a: [10], b: [], c: [5, 5] };
        expect(sumOfObjectLists(obj2)).toBe(20);

        // Test with negative numbers
        const obj3 = { x: [-1, -2], y: [10], z: [-5] };
        expect(sumOfObjectLists(obj3)).toBe(2);

        // Test with an empty object
        expect(sumOfObjectLists({})).toBe(0);
    });
});
