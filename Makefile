ENV ?= development
DC := docker compose
PM := npm
-include .env

default: help
.PHONY: help
help:
	@echo "Usage: make [target]"
	@echo "Targets:"
	@echo "  shell    - Open a shell in the frontend container"
	@echo "  logs     - Follow logs of all containers"
	@echo "  install  - Install dependencies using npm"
	@echo "  build    - Build the Docker images"
	@echo "  up       - Start the containers in detached mode"
	@echo "  down     - Stop and remove the containers"
	@echo "  prune    - Remove all containers, images, and volumes"
	@echo "  open     - Open the application in the default browser"

## Open a shell in the frontend container
.PHONY: shell
shell:
	$(DC) exec -it frontend sh

## Follow logs of all containers
.PHONY: logs
logs:
	$(DC) logs -f

## Install dependencies using npm
.PHONY: install
install: 
	$(PM) install

## Build the Docker images
.PHONY: build
build:
	$(DC) build

## Start the containers in detached mode
.PHONY: up
up:
	$(DC) up -d --remove-orphans

## Stop and remove the containers
.PHONY: down
down:
	$(DC) down

## Remove all containers, images, and volumes
.PHONY: prune
prune:
	$(DC) down --rmi all --volumes --remove-orphans

## Open the application in the default browser
.PHONY: open
open:
	open http://$(HOSTNAME)
