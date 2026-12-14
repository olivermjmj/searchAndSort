# Sorting Algorithms

## Purpose

This project implements and compares four sorting algorithms using the same dataset.

The dataset consists of 10 webshop products sorted by price. Two products, Hoodie and Jeans, have the same price of 299 DKK to demonstrate sorting stability.

Each algorithm is tested using random, sorted and reversed datasets.

## Project Structure

| Class | Responsibility |
|---|---|
| Main.java | Executes the sorting algorithms and tests |
| Product.java | Represents a product with a name and price |
| Dataset.java | Generates datasets |
| BubbleSort.java | Implements Bubble Sort |
| MergeSort.java | Implements Merge Sort |
| QuickSort.java | Implements Quick Sort with two pivot strategies |
| HeapSort.java | Implements Heap Sort |

The project uses Java 17 and can be executed through `Main.java`.

## 1. Bubble Sort

Bubble Sort compares adjacent elements and swaps them if they are in the wrong order.

After each pass, the largest remaining element is in its final position.

Early exit stops the algorithm when a complete pass is performed without any swaps.

### Results

| Dataset | Comparisons | Swaps |
|---|---:|---:|
| Random | 30 | 12 |
| Sorted | 9 | 0 |
| Reversed | 45 | 44 |

The sorted dataset requires only nine comparisons because early exit stops the algorithm after the first pass.

Bubble Sort is stable because elements with equal prices are not swapped.

## 2. Merge Sort

Merge Sort uses the Divide and Conquer principle.

| Phase | Description |
|---|---|
| Divide | Split the list into two halves |
| Conquer | Sort both halves recursively |
| Combine | Merge the sorted halves |

The recursion stops when a list contains one or zero elements.

### Results

| Dataset | Comparisons |
|---|---:|
| Random | 21 |
| Sorted | 15 |
| Reversed | 19 |

Merge Sort performs fewer comparisons than Bubble Sort on random and reversed input in these tests.

Merge Sort is stable because the implementation selects the element from the left half first when two prices are equal.

This is ensured by using `<=` during the merge operation.

## 3. Quick Sort

Quick Sort uses Divide and Conquer with Lomuto partitioning.

The algorithm selects a pivot, moves elements smaller than or equal to the pivot to the left and larger elements to the right.

The pivot is placed in its final position, and both remaining partitions are sorted recursively.

### Results with Last Element as Pivot

| Dataset | Comparisons | Swaps |
|---|---:|---:|
| Random | 25 | 10 |
| Sorted | 45 | 0 |
| Reversed | 45 | 5 |

### Results with Random Pivot

| Dataset | Comparisons | Swaps |
|---|---:|---:|
| Random | 27 | 12 |
| Sorted | 30 | 10 |
| Reversed | 28 | 16 |

### Pivot Selection

Selecting the last element as pivot performs poorly on sorted input because the partitions become unbalanced.

The following results demonstrate this using larger sorted datasets.

| Dataset Size | Last Pivot | Random Pivot |
|---|---:|---:|
| 100 | 4950 | 659 |
| 500 | 124750 | 4623 |
| 1000 | 499500 | 10836 |

At 1000 elements, the last pivot strategy requires approximately 46 times as many comparisons.

Random pivot selection improves the expected performance but does not eliminate the worst case.

Quick Sort is not stable because partitioning can change the relative order of elements with equal prices.

## 4. Heap Sort

Heap Sort uses a max heap built directly inside an array without using Java's PriorityQueue.

A max heap ensures that every parent is greater than or equal to its children. The largest element is therefore located at the root.

### Index Formulas

| Relation | Formula |
|---|---|
| Left child | `2 * i + 1` |
| Right child | `2 * i + 2` |
| Parent | `(i - 1) / 2` |

### Sorting Phases

| Phase | Description | Complexity |
|---|---|---|
| Build heap | Convert the array into a max heap | O(n) |
| Extract root | Move the largest element to its final position | O(1) |
| Heapify | Restore the max heap property | O(log n) worst case |

The extraction and heapify operations are repeated until the entire array is sorted.

### Results

| Dataset | Comparisons |
|---|---:|
| Random | 38 |
| Sorted | 41 |
| Reversed | 35 |

Heap Sort is not stable because elements can be swapped across the array, changing their original relative order.

## 5. Sorting Stability

A stable sorting algorithm preserves the relative order of elements with equal values.

Hoodie and Jeans both have a price of 299 DKK.

| Algorithm | Stable |
|---|---|
| Bubble Sort | Yes |
| Merge Sort | Yes |
| Quick Sort | No |
| Heap Sort | No |

The instability of Quick Sort and Heap Sort is demonstrated using the following dataset.

**Before sorting**

`Hoodie (299), Jeans (299), Cap (99)`

**After sorting**

`Cap (99), Jeans (299), Hoodie (299)`

Hoodie and Jeans have changed their relative order despite having the same price.

## 6. Algorithm Comparison

### Total Comparisons

| Algorithm | Random | Sorted | Reversed |
|---|---:|---:|---:|
| Bubble Sort | 30 | 9 | 45 |
| Merge Sort | 21 | 15 | 19 |
| Quick Sort | 25 | 45 | 45 |
| Quick Sort Random Pivot | 27 | 30 | 28 |
| Heap Sort | 38 | 41 | 35 |

### Time Complexity

| Algorithm | Best Case | Average Case | Worst Case |
|---|---|---|---|
| Bubble Sort | O(n) | O(n²) | O(n²) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) |
| Quick Sort | O(n log n) | O(n log n) | O(n²) |
| Heap Sort | O(n)* | O(n log n) | O(n log n) |

*The implemented Heap Sort can achieve O(n) when all elements have equal values. For distinct values, the best case is O(n log n).

### Auxiliary Space Complexity

| Algorithm | Extra Space |
|---|---|
| Bubble Sort | O(1) |
| Merge Sort | O(n) |
| Quick Sort | O(log n) average |
| Quick Sort worst case | O(n) |
| Heap Sort | O(1) |

The Heap Sort algorithm itself uses O(1) auxiliary space. However, the current implementation uses O(n) additional space when converting the product list into an array.

## 7. Testing

All four algorithms were tested using random, sorted and reversed datasets.

The output was manually verified to ensure that products were sorted in ascending price order and that no products were lost.

Additional tests were performed to demonstrate sorting stability and the impact of pivot selection in Quick Sort.

## 8. Visualization

Open [docs/index.html](docs/index.html) in a modern browser. The visualizer runs offline without installation or a build step. For GitHub Pages, choose the repository branch and the /docs publishing folder.

Select an algorithm and dataset, then play, pause, or step in either direction. The timeline restores the product order, statistics, Java source highlight and recursive state at each step. Use the stability test to follow Hoodie and Jeans, or open Comparison to inspect the measured Java results alongside theoretical complexity.

| Algorithm | Visualization Focus |
|---|---|
| Bubble Sort | Adjacent comparisons, swaps and early exit |
| Merge Sort | Recursive division and merging |
| Quick Sort | Pivot selection, partitioning and balanced partitions |
| Heap Sort | Heap structure, array representation and heapify |

## Conclusion

| Algorithm | Best suited for |
|---|---|
| Bubble Sort | Small or nearly sorted datasets |
| Merge Sort | Stable sorting with predictable performance |
| Quick Sort | General sorting with efficient pivot selection |
| Heap Sort | Sorting with guaranteed worst case performance and low auxiliary space |

The results demonstrate that different algorithms perform better depending on the dataset and its initial order.

No single sorting algorithm is ideal for every situation. Stability, memory usage and time complexity should all be considered when selecting an algorithm.
