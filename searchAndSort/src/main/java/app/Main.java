package app;

import java.util.*;
import java.util.function.Consumer;

public class Main {

    public static void main(String[] args) {

        runTests("Bubble Sort:", BubbleSort::sort);

        System.out.println("\n--------------------------------");

        runTests("Merge Sort:", MergeSort::sort);

        System.out.println("\n--------------------------------");

        runTests("Quick Sort:", QuickSort::sort);

        System.out.println("\n--------------------------------");

        runTests("Quick Sort Random Pivot", QuickSort::sortRandomPivot);

        System.out.println("\n--------------------------------");

        testQuickSortStability();

        testLargeQuickSort();

        System.out.println("\n--------------------------------");

        runTests("Heap Sort:", HeapSort::sort);

        testHeapSortStability();
    }

    //------------------------------------------------------------------------------------------------------------------

    public static void runTests(
            String algorithm,
            Consumer<List<Product>> sorter) {

        System.out.println(algorithm);

        test("Random dataset", Dataset.randomDataset(), sorter);
        test("Sorted dataset", Dataset.sortedDataset(), sorter);
        test("Reversed dataset", Dataset.reversedDataset(), sorter);
    }

    //------------------------------------------------------------------------------------------------------------------

    public static void test(String title, List<Product> products, Consumer<List<Product>> sorter) {

        System.out.println("\n" + title);
        System.out.println("Before: " + products);

        sorter.accept(products);

        System.out.println("After: " + products);
    }

    //------------------------------------------------------------------------------------------------------------------

    public static void testQuickSortStability() {

        List<Product> products = new ArrayList<>(List.of(

                new Product("Hoodie", 299),
                new Product("Jeans", 299),
                new Product("Cap", 99)
        ));

        test("Quick Sort Stability Test", products, QuickSort::sort);
    }

    //------------------------------------------------------------------------------------------------------------------

    public static void testLargeQuickSort() {

        int[] sizes = {100, 500, 1000};

        for (int size : sizes) {

            System.out.println("\nDataset size: " + size);

            System.out.println("Last element as pivot:");

            QuickSort.sort(Dataset.largeSortedDataset(size));

            System.out.println("Random pivot:");

            QuickSort.sortRandomPivot(Dataset.largeSortedDataset(size));
        }
    }

    //------------------------------------------------------------------------------------------------------------------

    public static void testHeapSortStability() {

        List<Product> products = new ArrayList<>(List.of(
                new Product("Hoodie", 299),
                new Product("Jeans", 299),
                new Product("Cap", 99)
        ));

        test("Heap Sort Stability Test",
                products, HeapSort::sort);
    }
}