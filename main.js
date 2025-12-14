/**
 * Checks for Number
 *
 * @param { String } value
 * @returns { Boolean }
 */
function isNumber(value) {
    return !isNaN(Number(value));
}

/**
 * JSON Tokenizer
 *
 * @param { String } string
 * @returns { any[] }
 */
function tokenizer(string) {
    let current = 0;
    const tokens = [];

    while (current < string.length) {
        let char = string[current];

        if (char === "{") {
            tokens.push({ type: "BraceOpen", value: char });
            current++;
            continue;
        }

        if (char === "}") {
            tokens.push({ type: "BraceClose", value: char });
            current++;
            continue;
        }

        if (char === "[") {
            tokens.push({ type: "BracketOpen", value: char });
            current++;
            continue;
        }

        if (char === "]") {
            tokens.push({ type: "BracketClose", value: char });
            current++;
            continue;
        }

        if (char === ":") {
            tokens.push({ type: "Colon", value: char });
            current++;
            continue;
        }

        if (char === ",") {
            tokens.push({ type: "Comma", value: char });
            current++;
            continue;
        }

        if (char === '"') {
            let value = "";
            char = string[++current];
            while (char !== '"') {
                value += char;
                char = string[++current];
            }

            current++;
            tokens.push({ type: "String", value: value });
            continue;
        }

        if (char === "-" || /\d/.test(char)) {
            let value = "";
            while (
                char === "+" ||
                char === "-" ||
                char === "e" ||
                char === "." ||
                /\d/.test(char)
            ) {
                value += char;
                char = string[++current];
            }

            if (isNumber(value)) {
                tokens.push({ type: "Number", value });
            } else {
                throw new Error("Unexpected value: " + value);
            }

            continue;
        }

        if (/[a-zA-z]/.test(char)) {
            let value = "";

            while (/[a-zA-Z]/.test(char)) {
                value += char;
                char = string[++current];
            }

            if (value === "true") {
                tokens.push({ type: "True", value });
            } else if (value === "false") {
                tokens.push({ type: "False", value });
            } else if (value === "null") {
                tokens.push({ type: "Null", value });
            } else {
                throw new Error("Unexpected value: " + value);
            }

            continue;
        }

        if (/\s/.test(char)) {
            current++;
            continue;
        }

        throw new Error("Unexpected character: " + char);
    }

    return tokens;
}

/**
 * Parser + AST for tokens
 *
 * @param { any[] } tokens
 * @returns { any }
 */
function parser(tokens) {
    if (!tokens.length) {
        throw new Error("Nothing to parse. Exiting!");
    }

    let current = 0;

    function advance() {
        return tokens[++current];
    }

    function parseValue() {
        const token = tokens[current];

        // Gives ASTNode
        // switch (token.type) {
        //     case "String":
        //         return { type: "String", value: token.value };
        //     case "Number":
        //         return { type: "Number", value: Number(token.value) };
        //     case "True":
        //         return { type: "Boolean", value: true };
        //     case "False":
        //         return { type: "Boolean", value: false };
        //     case "Null":
        //         return { type: "Null" };
        //     case "BraceOpen":
        //         return parseObject();
        //     case "BracketOpen":
        //         return parseArray();
        //     default:
        //         throw new Error(`Unexpected token type: ${token.type}`);
        // }

        // Gives value
        switch (token.type) {
            case "String":
                return token.value;
            case "Number":
                return Number(token.value);
            case "True":
                return true;
            case "False":
                return false;
            case "Null":
                return null;
            case "BraceOpen":
                return parseObject();
            case "BracketOpen":
                return parseArray();
            default:
                throw new Error(`Unexpected token type: ${token.type}`);
        }
    }

    function parseObject() {
        const node = { type: "Object", value: {} };

        let token = advance();

        while (token.type !== "BraceClose") {
            if (token.type === "String") {
                const key = token.value;
                token = advance();

                if (token.type !== "Colon") {
                    throw new Error("Expected : in key-value pair");
                }
                token = advance();

                const value = parseValue();
                node.value[key] = value;
            } else {
                throw new Error(`Expected String key in object. Token type: ${token.type}`);
            }

            token = advance();
            if (token.type === "Comma") token = advance();
        }

        // Gives ASTNode
        // return node;

        // Gives Value
        return node.value;
    }

    function parseArray() {
        const node = { type: "Array", value: [] };
        let token = advance();

        while (token.type !== "BracketClose") {
            const value = parseValue();
            node.value.push(value);

            token = advance();
            if (token.type === "Comma") token = advance();
        }

        // Gives ASTNode
        // return node;

        // Gives Value
        return node.value;
    }

    return parseValue();
}

let output = parser(
    tokenizer(
        JSON.stringify({
            products: [
                {
                    id: 1,
                    title: "Essence Mascara Lash Princess",
                    category: "beauty",
                    price: 9.99,
                    discountPercentage: 7.17,
                    rating: 4.94,
                    stock: 5,
                    tags: ["beauty", "mascara"],
                    brand: "Essence",
                    sku: "RCH45Q1A",
                    weight: 2,
                    dimensions: {
                        width: 23.17,
                        height: 14.43,
                        depth: 28.01,
                    },
                    warrantyInformation: "1 month warranty",
                    shippingInformation: "Ships in 1 month",
                    availabilityStatus: "Low Stock",
                    reviews: [
                        {
                            rating: 5,
                            comment: "Very satisfied!",
                            date: "2024-05-23T08:56:21.618Z",
                            reviewerName: "Scarlett Wright",
                            reviewerEmail: "scarlett.wright@x.dummyjson.com",
                        },
                    ],
                    returnPolicy: "30 days return policy",
                    minimumOrderQuantity: 24,
                    meta: {
                        createdAt: "2024-05-23T08:56:21.618Z",
                        updatedAt: "2024-05-23T08:56:21.618Z",
                        barcode: "9164035109868",
                        qrCode: "https://dummyjson.com/public/qr-code.png",
                    },
                    images: [
                        "https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/1.png",
                    ],
                    thumbnail:
                        "https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/thumbnail.png",
                },
            ],
            total: 194,
            skip: 0,
            limit: 30,
        })
    )
);

console.log(JSON.stringify(output, "", 2));
