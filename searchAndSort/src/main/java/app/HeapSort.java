package app;

import java.util.*;

public class HeapSort {

    public static void sort(List<Product> products) {

        Product[] heap = products.toArray(new Product[0]);

        long comparisons = sortArray(heap);

        // Copy the sorted array back into the list
        for (int i = 0; i < heap.length; i++) {
            products.set(i, heap[i]);
        }

        System.out.println("Comparisons: " + comparisons);
    }

    //------------------------------------------------------------------------------------------------------------------

    private static long sortArray(Product[] heap) {

        int n = heap.length;
        long comparisons = 0;

        if (n < 2) {
            return 0;
        }

        // Phase 1: Build max heap
        for (int i = (n - 2) / 2; i >= 0; i--) {
            comparisons += heapify(heap, n, i);
        }

        // Phase 2: Sort the array
        for (int i = n - 1; i > 0; i--) {

            swap(heap, 0, i);

            comparisons += heapify(heap, i, 0);
        }

        return comparisons;
    }

    //------------------------------------------------------------------------------------------------------------------

    private static long heapify(Product[] heap, int size, int i) {

        long comparisons = 0;

        while (true) {

            int largest = i;
            int left = 2 * i + 1;
            int right = 2 * i + 2;

            if (left < size) {
                comparisons++;

                if (heap[left].getPrice() > heap[largest].getPrice()) {
                    largest = left;
                }
            }

            if (right < size) {
                comparisons++;

                if (heap[right].getPrice() > heap[largest].getPrice()) {

                    largest = right;
                }
            }

            if (largest == i) {
                break;
            }

            swap(heap, i, largest);

            i = largest;
        }

        return comparisons;
    }

    //------------------------------------------------------------------------------------------------------------------

    private static void swap(Product[] heap, int i, int j) {

        Product temp = heap[i];

        heap[i] = heap[j];
        heap[j] = temp;
    }
}