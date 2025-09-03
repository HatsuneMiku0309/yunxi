import { ParameterizedContext } from "koa";
import { IJWTPayload } from "./authentication/authentication.interface";
import { IRouterParamContext } from "koa-router";
import { Utils } from "./utils";
import { IConfig } from "../config.interface";

export interface IContextState {
  jwt: string;
  user: IJWTPayload
}

export interface ICotnext<T extends IContextState = IContextState> extends ParameterizedContext<T, IRouterParamContext<any, {}>, any> {

}

export interface IMyRouterOptions {
  utils: Utils;
  config?: IConfig;
}
