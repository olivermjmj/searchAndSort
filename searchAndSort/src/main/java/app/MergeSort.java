package app;

import java.util.*;

public class MergeSort {

    public static void sort(List<Product> products) {

        int comparisons = mergeSort(products);

        System.out.println("Comparisons: " + comparisons);
    }

    //------------------------------------------------------------------------------------------------------------------

    private static int mergeSort(List<Product> products) {

        // Base case
        if (products.size() <= 1) {
            return 0;
        }

        // Divide
        int middle = products.size() / 2;

        List<Product> left = new ArrayList<>(products.subList(0, middle));

        List<Product> right = new ArrayList<>(products.subList(middle, products.size()));

        // Conquer
        int comparisons = mergeSort(left);
        comparisons += mergeSort(right);

        // Combine
        comparisons += merge(products, left, right);

        return comparisons;
    }

    //------------------------------------------------------------------------------------------------------------------

    private static int merge(List<Product> products, List<Product> left, List<Product> right) {

        int i = 0;
        int j = 0;
        int k = 0;
        int comparisons = 0;

        while (i < left.size() && j < right.size()) {

            comparisons++;

            if (left.get(i).getPrice() <= right.get(j).getPrice()) {

                products.set(k++, left.get(i++));

            } else {

                products.set(k++, right.get(j++));
            }
        }

        // Add remaining elements from left
        while (i < left.size()) {

            products.set(k++, left.get(i++));
        }

        // Add remaining elements from right
        while (j < right.size()) {

            products.set(k++, right.get(j++));
        }

        return comparisons;
    }
}