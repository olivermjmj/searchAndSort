package app;

import java.util.*;

public class BubbleSort {

    public static void sort(List<Product> products) {

        int comparisons = 0;
        int swaps = 0;
        int n = products.size();

        for (int i = 0; i < n - 1; i++) {

            boolean swapped = false;

            for (int j = 0; j < n - i - 1; j++) {

                comparisons++;

                if (products.get(j).getPrice() > products.get(j + 1).getPrice()) {

                    Product temp = products.get(j);

                    products.set(j, products.get(j + 1));
                    products.set(j + 1, temp);

                    swaps++;
                    swapped = true;
                }
            }

            if (!swapped) {
                break;
            }
        }

        System.out.println("Comparisons: " + comparisons);
        System.out.println("Swaps: " + swaps);
    }
}