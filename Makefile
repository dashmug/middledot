.PHONY: install dev build typecheck lint format format-check test test-e2e validate-harness validate clean

install:
	npm install

dev:
	npm run dev

build:
	npm run build

typecheck:
	npm run typecheck

lint:
	npm run lint

format:
	npm run format

format-check:
	npm run format:check

test:
	npm run test

test-e2e:
	npm run test:e2e

validate-harness:
	npm run validate:harness

validate:
	npm run validate

clean:
	rm -rf dist coverage playwright-report test-results
