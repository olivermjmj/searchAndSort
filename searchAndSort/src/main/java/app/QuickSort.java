package app;

import java.util.*;

public class QuickSort {

    private static class Stats {
        long comparisons = 0;
        long swaps = 0;
    }

    //------------------------------------------------------------------------------------------------------------------

    public static void sort(List<Product> products) {
        runSort(products, null);
    }

    //------------------------------------------------------------------------------------------------------------------

    public static void sortRandomPivot(List<Product> products) {
        runSort(products, new Random(42));
    }

    //------------------------------------------------------------------------------------------------------------------

    private static void runSort(
            List<Product> products, Random random) {

        Stats stats = new Stats();

        quickSort(products, 0, products.size() - 1, stats, random);

        System.out.println("Comparisons: " + stats.comparisons);
        System.out.println("Swaps: " + stats.swaps);
    }

    //------------------------------------------------------------------------------------------------------------------

    private static void quickSort(List<Product> products, int low, int high, Stats stats, Random random) {

        // Base case
        if (low >= high) {
            return;
        }

        // Alternative pivot selection
        if (random != null) {

            int pivotIndex = low + random.nextInt(high - low + 1);
            swap(products, pivotIndex, high, stats);
        }

        // Partition
        int pivotIndex = partition(products, low, high, stats);

        // Sort left side recursively
        quickSort(products, low, pivotIndex - 1, stats, random);

        // Sort right side recursively
        quickSort(products, pivotIndex + 1, high, stats, random);
    }

    //------------------------------------------------------------------------------------------------------------------

    private static int partition(List<Product> products, int low, int high, Stats stats) {

        int pivot = products.get(high).getPrice();

        int i = low - 1;

        for (int j = low; j < high; j++) {

            stats.comparisons++;

            if (products.get(j).getPrice() <= pivot) {

                i++;
                swap(products, i, j, stats);
            }
        }

        // Place pivot in its final position
        swap(products, i + 1, high, stats);

        return i + 1;
    }

    //------------------------------------------------------------------------------------------------------------------

    private static void swap(List<Product> products, int i, int j, Stats stats) {

        if (i == j) {
            return;
        }

        Product temp = products.get(i);

        products.set(i, products.get(j));
        products.set(j, temp);

        stats.swaps++;
    }
}