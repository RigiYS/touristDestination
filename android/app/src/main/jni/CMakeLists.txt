cmake_minimum_required(VERSION 3.13)

# Define the library name for the app. This mirrors the default React Native setup.
project(appmodules)

# Force C++20 in CMake so all compilation units use the correct standard.
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

# Ensure Folly picks libc++ if it needs it and avoid searching for a config file.
add_definitions(-DFOLLY_NO_CONFIG=1)
add_definitions(-DFOLLY_USE_LIBCPP=1)

# Ensure the shared libc++ runtime is passed to the linker for all shared
# libraries. This is a global setting and must be set before targets are
# configured/linked so that linking commands pick it up.
set(CMAKE_SHARED_LINKER_FLAGS "${CMAKE_SHARED_LINKER_FLAGS} -lc++_shared")

# Include the React Native application helper which sets up the shared library
# and handles autolinking / prefab integration.
include(${REACT_ANDROID_DIR}/cmake-utils/ReactNative-application.cmake)

# Explicitly link the shared libc++ to avoid undefined C++ runtime symbols.
# React Native's helper and autolinking create several native targets
# (for example: appmodules, react_codegen_*, etc.). Some of those
# targets produce their own shared libraries and must link to the
# libc++ runtime. Instead of trying to predict each name, add the
# plain-form link to every non-interface target created in this
# build. We use the plain signature to match the helper's usage and
# avoid mixed-signature CMake errors.

# Link c++_shared to the main project target as well (keeps parity).
target_link_libraries(${CMAKE_PROJECT_NAME} c++_shared)

# Also link c++_shared to all non-interface targets generated in the
# global scope. This ensures autolinked libraries (like the
# react_codegen_* targets) get the correct C++ runtime.
get_property(__all_targets GLOBAL PROPERTY TARGETS)
foreach(__t IN LISTS __all_targets)
	if(TARGET ${__t})
		get_target_property(_type ${__t} TYPE)
		if(NOT _type STREQUAL "INTERFACE_LIBRARY")
			# Use the plain signature to match ReactNative-application.cmake.
			target_link_libraries(${__t} c++_shared)
		endif()
	endif()
endforeach()
