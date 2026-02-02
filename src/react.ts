import {isEqual, isFunction} from 'lodash'
import React from 'react'
import {RefObject} from "react";

type TargetValue<T> = T | undefined | null

type TargetType = HTMLElement | Element | Window | Document

export type BasicTarget<T extends TargetType=Element> =
    | (() => TargetValue<T>)
    | TargetValue<T>
    | RefObject<TargetValue<T>>

export function getTargetElement<T extends TargetType>(target: BasicTarget<T>, defaultElement?: T) {
    if (!target) {
        return defaultElement
    }

    let targetElement: TargetValue<T>
    if (isFunction(target)) {
        targetElement = target()
    } else if ('current' in target) {
        targetElement = target.current
    } else {
        targetElement = target
    }

    return targetElement
}

type PropsAreEqualFn<P> = (prevProps: Readonly<P>, nextProps: Readonly<P>) => boolean

export function ReactMemo<P extends object>(Component: React.FunctionComponent<P>, propsAreEqual?: PropsAreEqualFn<P>) {
    const customPropsAreEqualFn: PropsAreEqualFn<P> = (prev, next) => {
        const prevKeys = Object.keys(prev).filter(key => typeof prev[key as keyof P] !== 'function') as Array<keyof P>
        const nextKeys = Object.keys(next).filter(key => typeof next[key as keyof P] !== 'function') as Array<keyof P>

        if (prevKeys.length !== nextKeys.length) {
            return false
        }

        for (const key of prevKeys) {
            const prevValue = prev[key]
            const nextValue = next[key]

            if (key === 'children') {
                if (prevValue !== nextValue) {
                    return false
                }
            } else {
                if (!isEqual(prevValue, nextValue)) {
                    return false
                }
            }
        }

        return true
    }

    return React.memo(Component, propsAreEqual ?? customPropsAreEqualFn)
}
