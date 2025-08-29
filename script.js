
document.addEventListener('DOMContentLoaded', function () {
    const fromValue = document.getElementById('from-value');
    const toValue = document.getElementById('to-value');
    const fromUnit = document.getElementById('from-unit');
    const toUnit = document.getElementById('to-unit');
    const swapBtn = document.getElementById('swap-btn');
    const categoryButtons = document.querySelectorAll('.category-btn');

    let currentCategory = 'length';

    // Unit definitions
    const units = {
        length: {
            meters: 1,
            kilometers: 1000,
            centimeters: 0.01,
            millimeters: 0.001,
            miles: 1609.34,
            yards: 0.9144,
            feet: 0.3048,
            inches: 0.0254
        },
        weight: {
            kilograms: 1,
            grams: 0.001,
            milligrams: 0.000001,
            pounds: 0.453592,
            ounces: 0.0283495,
            tons: 1000,
            'metric tons': 1000
        },
        temperature: {
            celsius: 'celsius',
            fahrenheit: 'fahrenheit',
            kelvin: 'kelvin'
        },
        area: {
            'square meters': 1,
            'square kilometers': 1000000,
            'square miles': 2589988.11,
            'square yards': 0.836127,
            'square feet': 0.092903,
            acres: 4046.86,
            hectares: 10000
        },
        volume: {
            liters: 1,
            milliliters: 0.001,
            'cubic meters': 1000,
            'cubic centimeters': 0.001,
            gallons: 3.78541,
            quarts: 0.946353,
            pints: 0.473176,
            cups: 0.24,
            'fluid ounces': 0.0295735
        }
    };

    // Set active category
    categoryButtons.forEach(button => {
        button.addEventListener('click', function () {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.getAttribute('data-category');
            updateUnitOptions();
            convert();
        });
    });

    // Update unit options based on category
    function updateUnitOptions() {
        // Clear existing options
        fromUnit.innerHTML = '';
        toUnit.innerHTML = '';

        // Add new options
        for (const unit in units[currentCategory]) {
            const fromOption = document.createElement('option');
            fromOption.value = unit;
            fromOption.textContent = unit;

            const toOption = document.createElement('option');
            toOption.value = unit;
            toOption.textContent = unit;

            fromUnit.appendChild(fromOption);
            toUnit.appendChild(toOption);
        }

        // Set default selections
        if (currentCategory === 'length') {
            fromUnit.value = 'meters';
            toUnit.value = 'feet';
        } else if (currentCategory === 'weight') {
            fromUnit.value = 'kilograms';
            toUnit.value = 'pounds';
        } else if (currentCategory === 'temperature') {
            fromUnit.value = 'celsius';
            toUnit.value = 'fahrenheit';
        } else if (currentCategory === 'area') {
            fromUnit.value = 'square meters';
            toUnit.value = 'square feet';
        } else if (currentCategory === 'volume') {
            fromUnit.value = 'liters';
            toUnit.value = 'gallons';
        }
    }

    // Conversion functions
    function convert() {
        const inputValue = parseFloat(fromValue.value);
        if (isNaN(inputValue)) {
            toValue.value = '';
            return;
        }

        const fromUnitValue = fromUnit.value;
        const toUnitValue = toUnit.value;

        let result;

        if (currentCategory === 'temperature') {
            result = convertTemperature(inputValue, fromUnitValue, toUnitValue);
        } else {
            // For other units, convert to base unit first
            const baseValue = inputValue * units[currentCategory][fromUnitValue];
            result = baseValue / units[currentCategory][toUnitValue];
        }

        toValue.value = result.toFixed(6);
    }

    function convertTemperature(value, fromUnit, toUnit) {
        if (fromUnit === toUnit) return value;

        // Convert to Celsius first
        let celsius;
        switch (fromUnit) {
            case 'celsius':
                celsius = value;
                break;
            case 'fahrenheit':
                celsius = (value - 32) * 5 / 9;
                break;
            case 'kelvin':
                celsius = value - 273.15;
                break;
        }

        // Convert from Celsius to target unit
        switch (toUnit) {
            case 'celsius':
                return celsius;
            case 'fahrenheit':
                return (celsius * 9 / 5) + 32;
            case 'kelvin':
                return celsius + 273.15;
        }
    }

    // Swap units
    swapBtn.addEventListener('click', function () {
        const tempUnit = fromUnit.value;
        fromUnit.value = toUnit.value;
        toUnit.value = tempUnit;
        convert();
    });

    // Event listeners
    fromValue.addEventListener('input', convert);
    fromUnit.addEventListener('change', convert);
    toUnit.addEventListener('change', convert);

    // Initialize
    updateUnitOptions();
    convert();
});