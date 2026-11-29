const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
    js.configs.recommended,

    {
        files: ["frontend/**/*.js"],
        languageOptions: {
            globals: {
                ...globals.browser,
                addTask: "readonly"
            }
        }
    },

    {
        files: ["backend/**/*.js"],
        languageOptions: {
            globals: {
                ...globals.node
            }
        }
    }
];