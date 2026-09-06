# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [1.0.1] - 2026-09-06

### Fixed

- Exported page's email capture form incorrectly switched to the "success" state (hiding the form and showing the success message) even when a visitor submitted an email address that was already subscribed. Re-submitting a duplicate email now only shows the "You are already on the list." note and leaves the form visible, instead of also collapsing into the success view.
