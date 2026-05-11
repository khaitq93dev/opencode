import { Automation } from "@/automation/automation"
import { InstanceRef } from "@/effect/instance-ref"
import { Effect } from "effect"
import { AppRuntime } from "@/effect/app-runtime"
import { context } from "./instance-context"
import { InstanceStore } from "./instance-store"

export async function provide<R>(input: { directory: string; fn: () => R }): Promise<R> {
  const ctx = await AppRuntime.runPromise(
    InstanceStore.Service.use((store) => store.load({ directory: input.directory })),
  )
  return context.provide(ctx, async () => {
    await AppRuntime.runPromise(
      Automation.Service.use((automation) =>
        automation.init().pipe(
          Effect.catchCause((cause) => Effect.logWarning("automation init failed", { cause })),
          Effect.provideService(InstanceRef, ctx),
        ),
      ),
    )
    return input.fn()
  })
}

export * as WithInstance from "./with-instance"
