import type { JSXElementConstructor, ReactElement } from "react";

import type { OptionProps } from "../Option/index.js";

export type OptionChild = ReactElement<OptionProps, string | JSXElementConstructor<any>>;
