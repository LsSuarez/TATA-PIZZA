import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from "@tanstack/react-query";
import type { Address, CreateAddressBody, CreateCustomerBody, CreateMenuItemBody, CreateMyOrderBody, CreateOrderBody, CreateRatingBody, Customer, CustomerProfile, DashboardStats, ErrorResponse, HealthStatus, ListCustomersParams, ListMenuItemsParams, ListOrdersParams, MenuItem, OrderWithItems, Rating, SubmitPaymentBody, UpdateAddressBody, UpdateCustomerBody, UpdateMenuItemBody, UpdateOrderPaymentBody, UpdateOrderStatusBody, UpsertProfileBody, WhatsappWebhookBody, WhatsappWebhookResponse } from "./api.schemas";
import { customFetch } from "../custom-fetch";
import type { ErrorType, BodyType } from "../custom-fetch";
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
/**
 * @summary Health check
 */
export declare const getHealthCheckUrl: () => string;
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary List all menu items
 */
export declare const getListMenuItemsUrl: (params?: ListMenuItemsParams) => string;
export declare const listMenuItems: (params?: ListMenuItemsParams, options?: RequestInit) => Promise<MenuItem[]>;
export declare const getListMenuItemsQueryKey: (params?: ListMenuItemsParams) => readonly ["/api/menu", ...ListMenuItemsParams[]];
export declare const getListMenuItemsQueryOptions: <TData = Awaited<ReturnType<typeof listMenuItems>>, TError = ErrorType<unknown>>(params?: ListMenuItemsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listMenuItems>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listMenuItems>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListMenuItemsQueryResult = NonNullable<Awaited<ReturnType<typeof listMenuItems>>>;
export type ListMenuItemsQueryError = ErrorType<unknown>;
/**
 * @summary List all menu items
 */
export declare function useListMenuItems<TData = Awaited<ReturnType<typeof listMenuItems>>, TError = ErrorType<unknown>>(params?: ListMenuItemsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listMenuItems>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a menu item
 */
export declare const getCreateMenuItemUrl: () => string;
export declare const createMenuItem: (createMenuItemBody: CreateMenuItemBody, options?: RequestInit) => Promise<MenuItem>;
export declare const getCreateMenuItemMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createMenuItem>>, TError, {
        data: BodyType<CreateMenuItemBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createMenuItem>>, TError, {
    data: BodyType<CreateMenuItemBody>;
}, TContext>;
export type CreateMenuItemMutationResult = NonNullable<Awaited<ReturnType<typeof createMenuItem>>>;
export type CreateMenuItemMutationBody = BodyType<CreateMenuItemBody>;
export type CreateMenuItemMutationError = ErrorType<unknown>;
/**
 * @summary Create a menu item
 */
export declare const useCreateMenuItem: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createMenuItem>>, TError, {
        data: BodyType<CreateMenuItemBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createMenuItem>>, TError, {
    data: BodyType<CreateMenuItemBody>;
}, TContext>;
/**
 * @summary Get a menu item by ID
 */
export declare const getGetMenuItemUrl: (id: number) => string;
export declare const getMenuItem: (id: number, options?: RequestInit) => Promise<MenuItem>;
export declare const getGetMenuItemQueryKey: (id: number) => readonly [`/api/menu/${number}`];
export declare const getGetMenuItemQueryOptions: <TData = Awaited<ReturnType<typeof getMenuItem>>, TError = ErrorType<ErrorResponse>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMenuItem>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getMenuItem>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetMenuItemQueryResult = NonNullable<Awaited<ReturnType<typeof getMenuItem>>>;
export type GetMenuItemQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Get a menu item by ID
 */
export declare function useGetMenuItem<TData = Awaited<ReturnType<typeof getMenuItem>>, TError = ErrorType<ErrorResponse>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMenuItem>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update a menu item
 */
export declare const getUpdateMenuItemUrl: (id: number) => string;
export declare const updateMenuItem: (id: number, updateMenuItemBody: UpdateMenuItemBody, options?: RequestInit) => Promise<MenuItem>;
export declare const getUpdateMenuItemMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateMenuItem>>, TError, {
        id: number;
        data: BodyType<UpdateMenuItemBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateMenuItem>>, TError, {
    id: number;
    data: BodyType<UpdateMenuItemBody>;
}, TContext>;
export type UpdateMenuItemMutationResult = NonNullable<Awaited<ReturnType<typeof updateMenuItem>>>;
export type UpdateMenuItemMutationBody = BodyType<UpdateMenuItemBody>;
export type UpdateMenuItemMutationError = ErrorType<ErrorResponse>;
/**
 * @summary Update a menu item
 */
export declare const useUpdateMenuItem: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateMenuItem>>, TError, {
        id: number;
        data: BodyType<UpdateMenuItemBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateMenuItem>>, TError, {
    id: number;
    data: BodyType<UpdateMenuItemBody>;
}, TContext>;
/**
 * @summary Delete a menu item
 */
export declare const getDeleteMenuItemUrl: (id: number) => string;
export declare const deleteMenuItem: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteMenuItemMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteMenuItem>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteMenuItem>>, TError, {
    id: number;
}, TContext>;
export type DeleteMenuItemMutationResult = NonNullable<Awaited<ReturnType<typeof deleteMenuItem>>>;
export type DeleteMenuItemMutationError = ErrorType<ErrorResponse>;
/**
 * @summary Delete a menu item
 */
export declare const useDeleteMenuItem: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteMenuItem>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteMenuItem>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary List orders
 */
export declare const getListOrdersUrl: (params?: ListOrdersParams) => string;
export declare const listOrders: (params?: ListOrdersParams, options?: RequestInit) => Promise<OrderWithItems[]>;
export declare const getListOrdersQueryKey: (params?: ListOrdersParams) => readonly ["/api/orders", ...ListOrdersParams[]];
export declare const getListOrdersQueryOptions: <TData = Awaited<ReturnType<typeof listOrders>>, TError = ErrorType<unknown>>(params?: ListOrdersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listOrders>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listOrders>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListOrdersQueryResult = NonNullable<Awaited<ReturnType<typeof listOrders>>>;
export type ListOrdersQueryError = ErrorType<unknown>;
/**
 * @summary List orders
 */
export declare function useListOrders<TData = Awaited<ReturnType<typeof listOrders>>, TError = ErrorType<unknown>>(params?: ListOrdersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listOrders>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a new order
 */
export declare const getCreateOrderUrl: () => string;
export declare const createOrder: (createOrderBody: CreateOrderBody, options?: RequestInit) => Promise<OrderWithItems>;
export declare const getCreateOrderMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createOrder>>, TError, {
        data: BodyType<CreateOrderBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createOrder>>, TError, {
    data: BodyType<CreateOrderBody>;
}, TContext>;
export type CreateOrderMutationResult = NonNullable<Awaited<ReturnType<typeof createOrder>>>;
export type CreateOrderMutationBody = BodyType<CreateOrderBody>;
export type CreateOrderMutationError = ErrorType<unknown>;
/**
 * @summary Create a new order
 */
export declare const useCreateOrder: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createOrder>>, TError, {
        data: BodyType<CreateOrderBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createOrder>>, TError, {
    data: BodyType<CreateOrderBody>;
}, TContext>;
/**
 * @summary Get an order by ID
 */
export declare const getGetOrderUrl: (id: number) => string;
export declare const getOrder: (id: number, options?: RequestInit) => Promise<OrderWithItems>;
export declare const getGetOrderQueryKey: (id: number) => readonly [`/api/orders/${number}`];
export declare const getGetOrderQueryOptions: <TData = Awaited<ReturnType<typeof getOrder>>, TError = ErrorType<ErrorResponse>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getOrder>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getOrder>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetOrderQueryResult = NonNullable<Awaited<ReturnType<typeof getOrder>>>;
export type GetOrderQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Get an order by ID
 */
export declare function useGetOrder<TData = Awaited<ReturnType<typeof getOrder>>, TError = ErrorType<ErrorResponse>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getOrder>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update order status
 */
export declare const getUpdateOrderStatusUrl: (id: number) => string;
export declare const updateOrderStatus: (id: number, updateOrderStatusBody: UpdateOrderStatusBody, options?: RequestInit) => Promise<OrderWithItems>;
export declare const getUpdateOrderStatusMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateOrderStatus>>, TError, {
        id: number;
        data: BodyType<UpdateOrderStatusBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateOrderStatus>>, TError, {
    id: number;
    data: BodyType<UpdateOrderStatusBody>;
}, TContext>;
export type UpdateOrderStatusMutationResult = NonNullable<Awaited<ReturnType<typeof updateOrderStatus>>>;
export type UpdateOrderStatusMutationBody = BodyType<UpdateOrderStatusBody>;
export type UpdateOrderStatusMutationError = ErrorType<ErrorResponse>;
/**
 * @summary Update order status
 */
export declare const useUpdateOrderStatus: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateOrderStatus>>, TError, {
        id: number;
        data: BodyType<UpdateOrderStatusBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateOrderStatus>>, TError, {
    id: number;
    data: BodyType<UpdateOrderStatusBody>;
}, TContext>;
/**
 * @summary Update order payment (submit proof or verify)
 */
export declare const getUpdateOrderPaymentUrl: (id: number) => string;
export declare const updateOrderPayment: (id: number, updateOrderPaymentBody: UpdateOrderPaymentBody, options?: RequestInit) => Promise<OrderWithItems>;
export declare const getUpdateOrderPaymentMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateOrderPayment>>, TError, {
        id: number;
        data: BodyType<UpdateOrderPaymentBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateOrderPayment>>, TError, {
    id: number;
    data: BodyType<UpdateOrderPaymentBody>;
}, TContext>;
export type UpdateOrderPaymentMutationResult = NonNullable<Awaited<ReturnType<typeof updateOrderPayment>>>;
export type UpdateOrderPaymentMutationBody = BodyType<UpdateOrderPaymentBody>;
export type UpdateOrderPaymentMutationError = ErrorType<ErrorResponse>;
/**
 * @summary Update order payment (submit proof or verify)
 */
export declare const useUpdateOrderPayment: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateOrderPayment>>, TError, {
        id: number;
        data: BodyType<UpdateOrderPaymentBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateOrderPayment>>, TError, {
    id: number;
    data: BodyType<UpdateOrderPaymentBody>;
}, TContext>;
/**
 * @summary Submit a rating for an order
 */
export declare const getCreateOrderRatingUrl: (id: number) => string;
export declare const createOrderRating: (id: number, createRatingBody: CreateRatingBody, options?: RequestInit) => Promise<Rating>;
export declare const getCreateOrderRatingMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createOrderRating>>, TError, {
        id: number;
        data: BodyType<CreateRatingBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createOrderRating>>, TError, {
    id: number;
    data: BodyType<CreateRatingBody>;
}, TContext>;
export type CreateOrderRatingMutationResult = NonNullable<Awaited<ReturnType<typeof createOrderRating>>>;
export type CreateOrderRatingMutationBody = BodyType<CreateRatingBody>;
export type CreateOrderRatingMutationError = ErrorType<ErrorResponse>;
/**
 * @summary Submit a rating for an order
 */
export declare const useCreateOrderRating: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createOrderRating>>, TError, {
        id: number;
        data: BodyType<CreateRatingBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createOrderRating>>, TError, {
    id: number;
    data: BodyType<CreateRatingBody>;
}, TContext>;
/**
 * @summary List customers
 */
export declare const getListCustomersUrl: (params?: ListCustomersParams) => string;
export declare const listCustomers: (params?: ListCustomersParams, options?: RequestInit) => Promise<Customer[]>;
export declare const getListCustomersQueryKey: (params?: ListCustomersParams) => readonly ["/api/customers", ...ListCustomersParams[]];
export declare const getListCustomersQueryOptions: <TData = Awaited<ReturnType<typeof listCustomers>>, TError = ErrorType<unknown>>(params?: ListCustomersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listCustomers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listCustomers>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListCustomersQueryResult = NonNullable<Awaited<ReturnType<typeof listCustomers>>>;
export type ListCustomersQueryError = ErrorType<unknown>;
/**
 * @summary List customers
 */
export declare function useListCustomers<TData = Awaited<ReturnType<typeof listCustomers>>, TError = ErrorType<unknown>>(params?: ListCustomersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listCustomers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create or upsert a customer
 */
export declare const getCreateCustomerUrl: () => string;
export declare const createCustomer: (createCustomerBody: CreateCustomerBody, options?: RequestInit) => Promise<Customer>;
export declare const getCreateCustomerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createCustomer>>, TError, {
        data: BodyType<CreateCustomerBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createCustomer>>, TError, {
    data: BodyType<CreateCustomerBody>;
}, TContext>;
export type CreateCustomerMutationResult = NonNullable<Awaited<ReturnType<typeof createCustomer>>>;
export type CreateCustomerMutationBody = BodyType<CreateCustomerBody>;
export type CreateCustomerMutationError = ErrorType<unknown>;
/**
 * @summary Create or upsert a customer
 */
export declare const useCreateCustomer: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createCustomer>>, TError, {
        data: BodyType<CreateCustomerBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createCustomer>>, TError, {
    data: BodyType<CreateCustomerBody>;
}, TContext>;
/**
 * @summary Get a customer by ID
 */
export declare const getGetCustomerUrl: (id: number) => string;
export declare const getCustomer: (id: number, options?: RequestInit) => Promise<Customer>;
export declare const getGetCustomerQueryKey: (id: number) => readonly [`/api/customers/${number}`];
export declare const getGetCustomerQueryOptions: <TData = Awaited<ReturnType<typeof getCustomer>>, TError = ErrorType<ErrorResponse>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCustomer>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getCustomer>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetCustomerQueryResult = NonNullable<Awaited<ReturnType<typeof getCustomer>>>;
export type GetCustomerQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Get a customer by ID
 */
export declare function useGetCustomer<TData = Awaited<ReturnType<typeof getCustomer>>, TError = ErrorType<ErrorResponse>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCustomer>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update a customer
 */
export declare const getUpdateCustomerUrl: (id: number) => string;
export declare const updateCustomer: (id: number, updateCustomerBody: UpdateCustomerBody, options?: RequestInit) => Promise<Customer>;
export declare const getUpdateCustomerMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateCustomer>>, TError, {
        id: number;
        data: BodyType<UpdateCustomerBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateCustomer>>, TError, {
    id: number;
    data: BodyType<UpdateCustomerBody>;
}, TContext>;
export type UpdateCustomerMutationResult = NonNullable<Awaited<ReturnType<typeof updateCustomer>>>;
export type UpdateCustomerMutationBody = BodyType<UpdateCustomerBody>;
export type UpdateCustomerMutationError = ErrorType<ErrorResponse>;
/**
 * @summary Update a customer
 */
export declare const useUpdateCustomer: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateCustomer>>, TError, {
        id: number;
        data: BodyType<UpdateCustomerBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateCustomer>>, TError, {
    id: number;
    data: BodyType<UpdateCustomerBody>;
}, TContext>;
/**
 * @summary Get orders for a specific customer
 */
export declare const getGetCustomerOrdersUrl: (id: number) => string;
export declare const getCustomerOrders: (id: number, options?: RequestInit) => Promise<OrderWithItems[]>;
export declare const getGetCustomerOrdersQueryKey: (id: number) => readonly [`/api/customers/${number}/orders`];
export declare const getGetCustomerOrdersQueryOptions: <TData = Awaited<ReturnType<typeof getCustomerOrders>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCustomerOrders>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getCustomerOrders>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetCustomerOrdersQueryResult = NonNullable<Awaited<ReturnType<typeof getCustomerOrders>>>;
export type GetCustomerOrdersQueryError = ErrorType<unknown>;
/**
 * @summary Get orders for a specific customer
 */
export declare function useGetCustomerOrders<TData = Awaited<ReturnType<typeof getCustomerOrders>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCustomerOrders>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Get authenticated customer profile
 */
export declare const getGetMyProfileUrl: () => string;
export declare const getMyProfile: (options?: RequestInit) => Promise<CustomerProfile>;
export declare const getGetMyProfileQueryKey: () => readonly ["/api/portal/me"];
export declare const getGetMyProfileQueryOptions: <TData = Awaited<ReturnType<typeof getMyProfile>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMyProfile>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getMyProfile>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetMyProfileQueryResult = NonNullable<Awaited<ReturnType<typeof getMyProfile>>>;
export type GetMyProfileQueryError = ErrorType<void>;
/**
 * @summary Get authenticated customer profile
 */
export declare function useGetMyProfile<TData = Awaited<ReturnType<typeof getMyProfile>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMyProfile>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create or update customer profile for authenticated user
 */
export declare const getUpsertMyProfileUrl: () => string;
export declare const upsertMyProfile: (upsertProfileBody: UpsertProfileBody, options?: RequestInit) => Promise<CustomerProfile>;
export declare const getUpsertMyProfileMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof upsertMyProfile>>, TError, {
        data: BodyType<UpsertProfileBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof upsertMyProfile>>, TError, {
    data: BodyType<UpsertProfileBody>;
}, TContext>;
export type UpsertMyProfileMutationResult = NonNullable<Awaited<ReturnType<typeof upsertMyProfile>>>;
export type UpsertMyProfileMutationBody = BodyType<UpsertProfileBody>;
export type UpsertMyProfileMutationError = ErrorType<void>;
/**
 * @summary Create or update customer profile for authenticated user
 */
export declare const useUpsertMyProfile: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof upsertMyProfile>>, TError, {
        data: BodyType<UpsertProfileBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof upsertMyProfile>>, TError, {
    data: BodyType<UpsertProfileBody>;
}, TContext>;
/**
 * @summary Get authenticated customer's orders
 */
export declare const getGetMyOrdersUrl: () => string;
export declare const getMyOrders: (options?: RequestInit) => Promise<OrderWithItems[]>;
export declare const getGetMyOrdersQueryKey: () => readonly ["/api/portal/orders"];
export declare const getGetMyOrdersQueryOptions: <TData = Awaited<ReturnType<typeof getMyOrders>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMyOrders>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getMyOrders>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetMyOrdersQueryResult = NonNullable<Awaited<ReturnType<typeof getMyOrders>>>;
export type GetMyOrdersQueryError = ErrorType<void>;
/**
 * @summary Get authenticated customer's orders
 */
export declare function useGetMyOrders<TData = Awaited<ReturnType<typeof getMyOrders>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMyOrders>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create an order for authenticated customer
 */
export declare const getCreateMyOrderUrl: () => string;
export declare const createMyOrder: (createMyOrderBody: CreateMyOrderBody, options?: RequestInit) => Promise<OrderWithItems>;
export declare const getCreateMyOrderMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createMyOrder>>, TError, {
        data: BodyType<CreateMyOrderBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createMyOrder>>, TError, {
    data: BodyType<CreateMyOrderBody>;
}, TContext>;
export type CreateMyOrderMutationResult = NonNullable<Awaited<ReturnType<typeof createMyOrder>>>;
export type CreateMyOrderMutationBody = BodyType<CreateMyOrderBody>;
export type CreateMyOrderMutationError = ErrorType<void>;
/**
 * @summary Create an order for authenticated customer
 */
export declare const useCreateMyOrder: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createMyOrder>>, TError, {
        data: BodyType<CreateMyOrderBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createMyOrder>>, TError, {
    data: BodyType<CreateMyOrderBody>;
}, TContext>;
/**
 * @summary Get a specific order for authenticated customer
 */
export declare const getGetMyOrderUrl: (id: number) => string;
export declare const getMyOrder: (id: number, options?: RequestInit) => Promise<OrderWithItems>;
export declare const getGetMyOrderQueryKey: (id: number) => readonly [`/api/portal/orders/${number}`];
export declare const getGetMyOrderQueryOptions: <TData = Awaited<ReturnType<typeof getMyOrder>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMyOrder>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getMyOrder>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetMyOrderQueryResult = NonNullable<Awaited<ReturnType<typeof getMyOrder>>>;
export type GetMyOrderQueryError = ErrorType<void>;
/**
 * @summary Get a specific order for authenticated customer
 */
export declare function useGetMyOrder<TData = Awaited<ReturnType<typeof getMyOrder>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMyOrder>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Submit payment proof for an order
 */
export declare const getSubmitMyPaymentUrl: (id: number) => string;
export declare const submitMyPayment: (id: number, submitPaymentBody: SubmitPaymentBody, options?: RequestInit) => Promise<OrderWithItems>;
export declare const getSubmitMyPaymentMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitMyPayment>>, TError, {
        id: number;
        data: BodyType<SubmitPaymentBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof submitMyPayment>>, TError, {
    id: number;
    data: BodyType<SubmitPaymentBody>;
}, TContext>;
export type SubmitMyPaymentMutationResult = NonNullable<Awaited<ReturnType<typeof submitMyPayment>>>;
export type SubmitMyPaymentMutationBody = BodyType<SubmitPaymentBody>;
export type SubmitMyPaymentMutationError = ErrorType<void>;
/**
 * @summary Submit payment proof for an order
 */
export declare const useSubmitMyPayment: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitMyPayment>>, TError, {
        id: number;
        data: BodyType<SubmitPaymentBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof submitMyPayment>>, TError, {
    id: number;
    data: BodyType<SubmitPaymentBody>;
}, TContext>;
/**
 * @summary Submit rating for a delivered order
 */
export declare const getSubmitMyRatingUrl: (id: number) => string;
export declare const submitMyRating: (id: number, createRatingBody: CreateRatingBody, options?: RequestInit) => Promise<Rating>;
export declare const getSubmitMyRatingMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitMyRating>>, TError, {
        id: number;
        data: BodyType<CreateRatingBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof submitMyRating>>, TError, {
    id: number;
    data: BodyType<CreateRatingBody>;
}, TContext>;
export type SubmitMyRatingMutationResult = NonNullable<Awaited<ReturnType<typeof submitMyRating>>>;
export type SubmitMyRatingMutationBody = BodyType<CreateRatingBody>;
export type SubmitMyRatingMutationError = ErrorType<void>;
/**
 * @summary Submit rating for a delivered order
 */
export declare const useSubmitMyRating: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitMyRating>>, TError, {
        id: number;
        data: BodyType<CreateRatingBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof submitMyRating>>, TError, {
    id: number;
    data: BodyType<CreateRatingBody>;
}, TContext>;
/**
 * @summary Get authenticated customer's addresses
 */
export declare const getGetMyAddressesUrl: () => string;
export declare const getMyAddresses: (options?: RequestInit) => Promise<Address[]>;
export declare const getGetMyAddressesQueryKey: () => readonly ["/api/portal/addresses"];
export declare const getGetMyAddressesQueryOptions: <TData = Awaited<ReturnType<typeof getMyAddresses>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMyAddresses>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getMyAddresses>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetMyAddressesQueryResult = NonNullable<Awaited<ReturnType<typeof getMyAddresses>>>;
export type GetMyAddressesQueryError = ErrorType<void>;
/**
 * @summary Get authenticated customer's addresses
 */
export declare function useGetMyAddresses<TData = Awaited<ReturnType<typeof getMyAddresses>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMyAddresses>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Add a new address
 */
export declare const getCreateMyAddressUrl: () => string;
export declare const createMyAddress: (createAddressBody: CreateAddressBody, options?: RequestInit) => Promise<Address>;
export declare const getCreateMyAddressMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createMyAddress>>, TError, {
        data: BodyType<CreateAddressBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createMyAddress>>, TError, {
    data: BodyType<CreateAddressBody>;
}, TContext>;
export type CreateMyAddressMutationResult = NonNullable<Awaited<ReturnType<typeof createMyAddress>>>;
export type CreateMyAddressMutationBody = BodyType<CreateAddressBody>;
export type CreateMyAddressMutationError = ErrorType<void>;
/**
 * @summary Add a new address
 */
export declare const useCreateMyAddress: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createMyAddress>>, TError, {
        data: BodyType<CreateAddressBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createMyAddress>>, TError, {
    data: BodyType<CreateAddressBody>;
}, TContext>;
/**
 * @summary Update an address
 */
export declare const getUpdateMyAddressUrl: (id: number) => string;
export declare const updateMyAddress: (id: number, updateAddressBody: UpdateAddressBody, options?: RequestInit) => Promise<Address>;
export declare const getUpdateMyAddressMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateMyAddress>>, TError, {
        id: number;
        data: BodyType<UpdateAddressBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateMyAddress>>, TError, {
    id: number;
    data: BodyType<UpdateAddressBody>;
}, TContext>;
export type UpdateMyAddressMutationResult = NonNullable<Awaited<ReturnType<typeof updateMyAddress>>>;
export type UpdateMyAddressMutationBody = BodyType<UpdateAddressBody>;
export type UpdateMyAddressMutationError = ErrorType<void>;
/**
 * @summary Update an address
 */
export declare const useUpdateMyAddress: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateMyAddress>>, TError, {
        id: number;
        data: BodyType<UpdateAddressBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateMyAddress>>, TError, {
    id: number;
    data: BodyType<UpdateAddressBody>;
}, TContext>;
/**
 * @summary Delete an address
 */
export declare const getDeleteMyAddressUrl: (id: number) => string;
export declare const deleteMyAddress: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteMyAddressMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteMyAddress>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteMyAddress>>, TError, {
    id: number;
}, TContext>;
export type DeleteMyAddressMutationResult = NonNullable<Awaited<ReturnType<typeof deleteMyAddress>>>;
export type DeleteMyAddressMutationError = ErrorType<void>;
/**
 * @summary Delete an address
 */
export declare const useDeleteMyAddress: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteMyAddress>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteMyAddress>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary Get dashboard statistics
 */
export declare const getGetDashboardStatsUrl: () => string;
export declare const getDashboardStats: (options?: RequestInit) => Promise<DashboardStats>;
export declare const getGetDashboardStatsQueryKey: () => readonly ["/api/stats/dashboard"];
export declare const getGetDashboardStatsQueryOptions: <TData = Awaited<ReturnType<typeof getDashboardStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDashboardStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getDashboardStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetDashboardStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getDashboardStats>>>;
export type GetDashboardStatsQueryError = ErrorType<unknown>;
/**
 * @summary Get dashboard statistics
 */
export declare function useGetDashboardStats<TData = Awaited<ReturnType<typeof getDashboardStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDashboardStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Webhook for n8n WhatsApp integration
 */
export declare const getWhatsappWebhookUrl: () => string;
export declare const whatsappWebhook: (whatsappWebhookBody: WhatsappWebhookBody, options?: RequestInit) => Promise<WhatsappWebhookResponse>;
export declare const getWhatsappWebhookMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof whatsappWebhook>>, TError, {
        data: BodyType<WhatsappWebhookBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof whatsappWebhook>>, TError, {
    data: BodyType<WhatsappWebhookBody>;
}, TContext>;
export type WhatsappWebhookMutationResult = NonNullable<Awaited<ReturnType<typeof whatsappWebhook>>>;
export type WhatsappWebhookMutationBody = BodyType<WhatsappWebhookBody>;
export type WhatsappWebhookMutationError = ErrorType<unknown>;
/**
 * @summary Webhook for n8n WhatsApp integration
 */
export declare const useWhatsappWebhook: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof whatsappWebhook>>, TError, {
        data: BodyType<WhatsappWebhookBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof whatsappWebhook>>, TError, {
    data: BodyType<WhatsappWebhookBody>;
}, TContext>;
export {};
//# sourceMappingURL=api.d.ts.map