/*
 * Limitless-owned WASI process setup shim.
 *
 * wasi-libc does not use the PWD environment variable to set its current
 * directory. It starts with cwd "/" and resolves relative paths against that
 * cwd, even when a "/work" preopen exists. Run chdir before user constructors
 * and main so ordinary relative file operations resolve through the private
 * /work preopen. The WASI host still enforces the /work-only write boundary.
 */
#include <unistd.h>

extern "C" {
__attribute__((constructor(101)))
static void limitless_set_working_directory() {
  if (chdir("/work") != 0) {
    static const char message[] =
        "[Limitless WASI] unable to set process working directory to /work\n";
    (void)write(2, message, sizeof(message) - 1);
    __builtin_trap();
  }
}
}
